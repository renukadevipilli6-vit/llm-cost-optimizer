import { notFound } from "next/navigation";
import { pool } from "@/lib/db";
import { getModel } from "@/lib/models";
import type { analyseWorkload } from "@/lib/engine";

type Analysis = ReturnType<typeof analyseWorkload>;

const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const name = (id: string) => getModel(id)?.name ?? id;

export default async function ReportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { rows } = await pool.query("SELECT results FROM reports WHERE slug = $1", [slug]);
  if (rows.length === 0) notFound();
  const a: Analysis = rows[0].results;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">Your LLM cost report</h1>

      <section className="mt-6 grid grid-cols-3 gap-4">
        <div>
          <p className="text-sm text-gray-500">Current monthly spend</p>
          <p className="text-3xl font-bold">{usd(a.currentCost)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Optimised monthly spend</p>
          <p className="text-3xl font-bold">{usd(a.finalCost)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Annual savings</p>
          <p className="text-3xl font-bold">{usd(a.annualSaving)}</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Per line</h2>
        <ul className="mt-2 space-y-2">
          {a.results.map((r, i) => (
            <li key={i} className="rounded border p-3">
              {name(r.currentModelId)} ({usd(r.currentCost)}/mo) →{" "}
              {name(r.recommendedModelId)}, saving {usd(r.totalSaving)}/mo
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}