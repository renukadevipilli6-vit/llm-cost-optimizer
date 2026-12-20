
import { notFound } from "next/navigation";
import { pool } from "@/lib/db";
import { ASSUMPTIONS } from "@/lib/engine";
import type { analyseWorkload } from "@/lib/engine";
import type { WorkloadLine } from "@/lib/types";

import LeverChart from "@/components/LeverChart";

import {
  usd,
  modelName,
  classifyReport,
  lineReason,
  tradeoff,
  TASK_LABEL,
  LEVER_LABEL,
} from "@/lib/reports";

type Analysis = ReturnType<typeof analyseWorkload>;

export default async function ReportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { rows } = await pool.query(
    "SELECT workload, results FROM reports WHERE slug = $1",
    [slug],
  );

  if (rows.length === 0) {
    notFound();
  }

  const analysis = rows[0].results as Analysis;
  const workload = rows[0].workload as WorkloadLine[];

  const classification = classifyReport({
    currentCost: analysis.currentCost,
    monthlySaving: analysis.monthlySaving,
    optimisationSaving: analysis.optimisationSaving,
  });

  const leverEntries = Object.entries(analysis.byLever);

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-6">
      <header>
        <h1 className="text-3xl font-bold">
          Your LLM Cost Optimisation Report
        </h1>

        <p className="mt-2 text-gray-500">
          An estimated breakdown of your monthly AI model spending.
        </p>
      </header>

      {/* Cost summary */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">
            Current monthly cost
          </p>
          <p className="mt-2 text-2xl font-bold">
            {usd(analysis.currentCost)}
          </p>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">
            Optimised monthly cost
          </p>
          <p className="mt-2 text-2xl font-bold">
            {usd(analysis.finalCost)}
          </p>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">
            Estimated annual savings
          </p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {usd(analysis.annualSaving)}
          </p>
        </div>
      </section>

      {/* Savings assessment */}
      <section className="rounded-xl border p-5">
        <h2 className="text-xl font-semibold">
          Savings assessment
        </h2>

        <p className="mt-2 capitalize">
          {classification} savings opportunity
        </p>

        <p className="mt-2 text-sm text-gray-500">
          These are estimates based on the pricing and optimisation
          assumptions currently configured in the application.
        </p>
      </section>

      {/* Savings chart */}
      <section className="rounded-xl border p-5">
        <h2 className="text-xl font-semibold">
          Monthly savings by optimisation
        </h2>

        <LeverChart data={analysis.byLever} />

        <div className="mt-4 space-y-2">
          {leverEntries.map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span>
                {LEVER_LABEL[key as keyof typeof LEVER_LABEL]}
              </span>
              <span>{usd(Number(value))}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Workload details */}
      <section className="rounded-xl border p-5">
        <h2 className="text-xl font-semibold">
          Workload details
        </h2>

        <div className="mt-4 space-y-4">
          {analysis.results.map((result, index) => {
            const line = workload[index];

            if (!line) return null;

            return (
              <article
                key={index}
                className="rounded-lg border p-4"
              >
                <h3 className="font-semibold">
                  {TASK_LABEL[line.task]}
                </h3>

                <p className="mt-2">
                  Current model:{" "}
                  {modelName(result.currentModelId)}
                </p>

                <p>
                  Recommended model:{" "}
                  {modelName(result.recommendedModelId)}
                </p>

                <p>
                  Current cost: {usd(result.currentCost)}
                </p>

                <p>
                  Final cost: {usd(result.finalCost)}
                </p>

                <p>
                  Estimated savings: {usd(result.totalSaving)}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  {lineReason(line, result)}
                </p>

                <h4 className="mt-4 font-medium">
                  Top model options
                </h4>

                <ul className="mt-2 space-y-2">
                  {result.topOptions.map((option) => (
                    <li key={option.modelId}>
                      {modelName(option.modelId)} —{" "}
                      {usd(option.monthlyCost)}/month
                      {option.tier !== undefined
                        ? ` (Tier ${option.tier})`
                        : ""}
                    </li>
                  ))}
                </ul>

                <h4 className="mt-4 font-medium">
                  Applied optimisations
                </h4>

                <ul className="mt-2 space-y-1">
                  {result.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>
                      {LEVER_LABEL[step.lever]}:{" "}
                      {usd(step.saving)}
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-sm text-gray-500">
                  {tradeoff(result.recommendedModelId, line.task)}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Calculation assumptions */}
      <section className="rounded-xl border p-5">
        <h2 className="text-xl font-semibold">
          Calculation assumptions
        </h2>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
          <li>
            Cache hit rate: {ASSUMPTIONS.cacheHitRate * 100}%
          </li>
          <li>
            Hours per month: {ASSUMPTIONS.hoursPerMonth}
          </li>
          <li>
            Committed usage discount assumption:{" "}
            {ASSUMPTIONS.meterlineDiscount * 100}%
          </li>
        </ul>
      </section>
    </main>
  );
}
