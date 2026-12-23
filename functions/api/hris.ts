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
