
import { pool } from "@/lib/db";

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT COUNT(*) AS reports FROM reports"
    );

    return Response.json({
      ok: true,
      reports: result.rows[0].reports,
    });
  } catch (err) {
    console.error(err);

    return Response.json(
      {
        ok: false,
        error: "Database connection failed",
      },
      { status: 500 }
    );
  }
}
