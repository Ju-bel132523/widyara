interface Env {
  DB: D1Database;
}

const json = (data: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

function monthRange(period: string): { start: string; end: string } {
  const [y, m] = period.split("-").map(Number);
  const start = `${y}-${String(m).padStart(2, "0")}-01`;
  const lastDay = new Date(y, m, 0).getDate();
  const end = `${y}-${String(m).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
  return { start, end };
}

function calcHours(checkIn: string | null, checkOut: string | null): number {
  if (!checkIn || !checkOut) return 0;
  const [ih, im] = checkIn.split(":").map(Number);
  const [oh, om] = checkOut.split(":").map(Number);
  const mins = oh * 60 + om - (ih * 60 + im);
  return mins > 0 ? mins / 60 : 0;
}

function autoCalc(input: {
  base_salary: number;
  fixed_allowance: number;
  variable_allowance: number;
  overtime_hours: number;
  late_count: number;
}) {
  const { base_salary, fixed_allowance, variable_allowance, overtime_hours, late_count } = input;

  const overtimePay = Math.round(overtime_hours * (base_salary / 173) * 1.5);

  const bpjsBasis = Math.min(base_salary + fixed_allowance, 6000000);
  const bpjsHealth = Math.round(bpjsBasis * 0.01);
  const bpjsEmployment = Math.round((base_salary + fixed_allowance) * 0.02);

  const monthlyGross = base_salary + fixed_allowance + variable_allowance + overtimePay;
  const annualGross = monthlyGross * 12;
  const ptkp = 54000000;
  const taxable = Math.max(0, annualGross - ptkp);
  const pph21 = Math.round((taxable * 0.05) / 12);

  const lateDeduction = late_count * 50000;

  const gross = monthlyGross;
  const totalDeduction = bpjsHealth + bpjsEmployment + pph21 + lateDeduction;
  const net = gross - totalDeduction;

  return {
    overtime_pay: overtimePay,
    bpjs_health: bpjsHealth,
    bpjs_employment: bpjsEmployment,
    pph21,
    late_deduction: lateDeduction,
    gross_salary: gross,
    total_deduction: totalDeduction,
    net_salary: net,
  };
}

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const action = url.searchParams.get("action") || "";

  try {
    if (request.method === "GET") {
      if (action === "employees") {
        const { results } = await env.DB.prepare(
          "SELECT * FROM hris_employees ORDER BY id DESC"
        ).all();
        return json({ success: true, data: results });
      }
      if (action === "attendance") {
        const date = url.searchParams.get("date") || new Date().toISOString().slice(0, 10);
        const { results } = await env.DB.prepare(
          "SELECT * FROM hris_attendance WHERE date = ? ORDER BY id DESC"
        ).bind(date).all();
        return json({ success: true, data: results });
      }
      if (action === "leaves") {
        const { results } = await env.DB.prepare(
          "SELECT * FROM hris_leaves ORDER BY id DESC"
        ).all();
        return json({ success: true, data: results });
      }
      if (action === "payroll") {
        const period = url.searchParams.get("period") || new Date().toISOString().slice(0, 7);
        const { results } = await env.DB.prepare(
          "SELECT * FROM hris_payroll WHERE period = ? ORDER BY id DESC"
        ).bind(period).all();
        return json({ success: true, data: results });
      }
      if (action === "summary") {
        const today = new Date().toISOString().slice(0, 10);
        const totalEmp = await env.DB.prepare("SELECT COUNT(*) AS n FROM hris_employees").first<{ n: number }>();
        const att = await env.DB.prepare(
          "SELECT status, COUNT(*) AS n FROM hris_attendance WHERE date = ? GROUP BY status"
        ).bind(today).all();
        const leaves = await env.DB.prepare(
          "SELECT COUNT(*) AS n FROM hris_leaves WHERE status = 'Menunggu'"
        ).first<{ n: number }>();
        return json({
          success: true,
          data: {
            totalEmployees: totalEmp?.n ?? 0,
            attendanceByStatus: att.results ?? [],
            pendingLeaves: leaves?.n ?? 0,
            date: today,
          },
        });
      }

      if (action === "payroll-v2") {
        const period = url.searchParams.get("period") || new Date().toISOString().slice(0, 7);
        const { results } = await env.DB.prepare(
          `SELECT p.*, e.name AS employee_name, e.position, e.division
           FROM hris_payroll_v2 p
           JOIN hris_employees e ON e.id = p.employee_id
           WHERE p.period = ?
           ORDER BY e.name ASC`
        ).bind(period).all();
        const rows = (results ?? []) as any[];
        const grand = rows.reduce(
          (acc, r) => ({
            base: acc.base + (r.base_salary ?? 0),
            allowance: acc.allowance + (r.fixed_allowance ?? 0) + (r.variable_allowance ?? 0),
            gross: acc.gross + (r.gross_salary ?? 0),
            deduction: acc.deduction + (r.total_deduction ?? 0),
            net: acc.net + (r.net_salary ?? 0),
          }),
          { base: 0, allowance: 0, gross: 0, deduction: 0, net: 0 }
        );
        return json({ success: true, data: rows, grandTotal: grand });
      }

      if (action === "payroll-v2-detail") {
        const employee_id = Number(url.searchParams.get("employee_id") || 0);
        const period = url.searchParams.get("period") || new Date().toISOString().slice(0, 7);
        const emp = await env.DB.prepare(
          "SELECT * FROM hris_employees WHERE id = ?"
        ).bind(employee_id).first<any>();
        if (!emp) return json({ success: false, message: "Karyawan tidak ditemukan" }, 404);

        const existing = await env.DB.prepare(
          "SELECT * FROM hris_payroll_v2 WHERE employee_id = ? AND period = ?"
        ).bind(employee_id, period).first<any>();

        const { start, end } = monthRange(period);
        const attRows = await env.DB.prepare(
          "SELECT * FROM hris_attendance WHERE employee_id = ? AND date >= ? AND date <= ?"
        ).bind(employee_id, start, end).all();
        const att = (attRows.results ?? []) as any[];

        let overtime_hours = 0;
        let late_count = 0;
        for (const a of att) {
          if (a.status === "Terlambat") late_count += 1;
          const h = calcHours(a.check_in, a.check_out);
          if (h > 8) overtime_hours += h - 8;
        }
        overtime_hours = Math.round(overtime_hours * 100) / 100;

        const base = existing?.base_salary ?? emp.base_salary ?? 0;
        const fixed = existing?.fixed_allowance ?? 0;
        const variable = existing?.variable_allowance ?? 0;

        const calc = autoCalc({
          base_salary: base,
          fixed_allowance: fixed,
          variable_allowance: variable,
          overtime_hours,
          late_count,
        });

        return json({
          success: true,
          employee: emp,
          existing: existing ?? null,
          auto: {
            overtime_hours,
            late_count,
            ...calc,
          },
        });
      }

      return json({ success: false, message: "Unknown action" }, 400);
    }

    if (request.method === "POST") {
      const body = await request.json<any>();

      if (action === "employee-create") {
        const res = await env.DB.prepare(
          `INSERT INTO hris_employees (name, email, position, division, employment_status, join_date, base_salary)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          body.name, body.email ?? null, body.position, body.division,
          body.employment_status ?? "Tetap", body.join_date, body.base_salary ?? 0
        ).run();
        return json({ success: true, id: res.meta.last_row_id });
      }

      if (action === "attendance-save") {
        const res = await env.DB.prepare(
          `INSERT INTO hris_attendance (employee_id, date, status, check_in, check_out, note)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(employee_id, date) DO UPDATE SET
             status=excluded.status, check_in=excluded.check_in, check_out=excluded.check_out, note=excluded.note`
        ).bind(
          body.employee_id, body.date, body.status ?? "Hadir",
          body.check_in ?? null, body.check_out ?? null, body.note ?? null
        ).run();
        return json({ success: true, id: res.meta.last_row_id });
      }

      if (action === "leave-create") {
        const res = await env.DB.prepare(
          `INSERT INTO hris_leaves (employee_id, start_date, end_date, type, reason, status)
           VALUES (?, ?, ?, ?, ?, 'Menunggu')`
        ).bind(
          body.employee_id, body.start_date, body.end_date,
          body.type ?? "Cuti Tahunan", body.reason ?? null
        ).run();
        return json({ success: true, id: res.meta.last_row_id });
      }

      if (action === "leave-update") {
        await env.DB.prepare("UPDATE hris_leaves SET status = ? WHERE id = ?")
          .bind(body.status, body.id).run();
        return json({ success: true });
      }

      if (action === "payroll-save") {
        const net = (body.base_salary ?? 0) + (body.allowance ?? 0) - (body.deduction ?? 0);
        const res = await env.DB.prepare(
          `INSERT INTO hris_payroll (employee_id, period, base_salary, allowance, deduction, net_salary)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(employee_id, period) DO UPDATE SET
             base_salary=excluded.base_salary, allowance=excluded.allowance,
             deduction=excluded.deduction, net_salary=excluded.net_salary`
        ).bind(body.employee_id, body.period, body.base_salary ?? 0, body.allowance ?? 0, body.deduction ?? 0, net).run();
        return json({ success: true, id: res.meta.last_row_id });
      }

      if (action === "payroll-v2-save") {
        const calc = autoCalc({
          base_salary: Number(body.base_salary) || 0,
          fixed_allowance: Number(body.fixed_allowance) || 0,
          variable_allowance: Number(body.variable_allowance) || 0,
          overtime_hours: Number(body.overtime_hours) || 0,
          late_count: Number(body.late_count) || 0,
        });

        const res = await env.DB.prepare(
          `INSERT INTO hris_payroll_v2 (
            employee_id, period,
            base_salary, fixed_allowance, variable_allowance,
            overtime_pay, overtime_hours,
            bpjs_health, bpjs_employment, pph21, late_deduction, late_count,
            gross_salary, total_deduction, net_salary,
            status, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, COALESCE(?, 'Draft'), CURRENT_TIMESTAMP)
          ON CONFLICT(employee_id, period) DO UPDATE SET
            base_salary=excluded.base_salary,
            fixed_allowance=excluded.fixed_allowance,
            variable_allowance=excluded.variable_allowance,
            overtime_pay=excluded.overtime_pay,
            overtime_hours=excluded.overtime_hours,
            bpjs_health=excluded.bpjs_health,
            bpjs_employment=excluded.bpjs_employment,
            pph21=excluded.pph21,
            late_deduction=excluded.late_deduction,
            late_count=excluded.late_count,
            gross_salary=excluded.gross_salary,
            total_deduction=excluded.total_deduction,
            net_salary=excluded.net_salary,
            updated_at=CURRENT_TIMESTAMP`
        ).bind(
          body.employee_id, body.period,
          body.base_salary ?? 0, body.fixed_allowance ?? 0, body.variable_allowance ?? 0,
          calc.overtime_pay, Number(body.overtime_hours) || 0,
          calc.bpjs_health, calc.bpjs_employment, calc.pph21, calc.late_deduction, Number(body.late_count) || 0,
          calc.gross_salary, calc.total_deduction, calc.net_salary,
          body.status ?? null
        ).run();
        return json({ success: true, id: res.meta.last_row_id, calc });
      }

      if (action === "payroll-v2-finalize") {
        await env.DB.prepare(
          "UPDATE hris_payroll_v2 SET status='Final', updated_at=CURRENT_TIMESTAMP WHERE employee_id=? AND period=?"
        ).bind(body.employee_id, body.period).run();
        return json({ success: true });
      }

      if (action === "payroll-v2-draft") {
        await env.DB.prepare(
          "UPDATE hris_payroll_v2 SET status='Draft', updated_at=CURRENT_TIMESTAMP WHERE employee_id=? AND period=?"
        ).bind(body.employee_id, body.period).run();
        return json({ success: true });
      }

      return json({ success: false, message: "Unknown action" }, 400);
    }

    if (request.method === "DELETE") {
      const id = Number(url.searchParams.get("id") || 0);
      if (action === "employee-delete") {
        await env.DB.prepare("DELETE FROM hris_employees WHERE id = ?").bind(id).run();
        return json({ success: true });
      }
      if (action === "leave-delete") {
        await env.DB.prepare("DELETE FROM hris_leaves WHERE id = ?").bind(id).run();
        return json({ success: true });
      }
      return json({ success: false, message: "Unknown action" }, 400);
    }

    return json({ success: false, message: "Method not allowed" }, 405);
  } catch (err) {
    return json({
      success: false,
      message: "HRIS error",
      error: err instanceof Error ? err.message : "Unknown error",
    }, 500);
  }
};
