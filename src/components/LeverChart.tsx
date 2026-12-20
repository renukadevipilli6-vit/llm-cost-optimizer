
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { LEVER_LABEL, usd } from "@/lib/reports";
import type { Lever } from "@/lib/engine";

export default function LeverChart({
  data,
}: {
  data: Record<Lever, number>;
}) {
  const chartData = Object.entries(data).map(([key, value]) => ({
    name: LEVER_LABEL[key as Lever],
    saving: Number(value.toFixed(2)),
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip formatter={(value) => usd(Number(value))} />
          <Bar dataKey="saving" name="Monthly savings" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
