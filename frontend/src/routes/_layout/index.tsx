import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import MetricCard from "../../components/MetricCard";
import useDashboardMetrics from "../../hooks/useDashboardMetrics";
import DateRangeSelector from "../../components/DateRangeSelector";

export const Route = createFileRoute("/_layout/")({
  component: Dashboard,
});

function Dashboard() {
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const { data, isLoading, isError, error } = useDashboardMetrics(dateRange);

  return (
    <div className="p-4">
      <div className="flex justify-end mb-4">
        <DateRangeSelector onChange={setDateRange} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: 11 }).map((_, i) => (
              <MetricCard
                key={i}
                title=""
                value=""
                percentageChange={0}
                sparklineData={[]}
                isLoading={true}
              />
            ))
          : isError
          ? <div>Error: {error.message}</div>
          : data?.map((metric: any, i: number) => (
              <MetricCard
                key={i}
                title={metric.title}
                value={metric.value}
                percentageChange={metric.percentageChange}
                sparklineData={metric.sparklineData}
              />
            ))}
      </div>
    </div>
  );
}
