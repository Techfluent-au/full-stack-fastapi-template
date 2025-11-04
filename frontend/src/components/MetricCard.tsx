import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface MetricCardProps {
  title: string;
  value: string;
  percentageChange: number;
  sparklineData: any[];
  isLoading?: boolean;
}

const MetricCard = ({
  title,
  value,
  percentageChange,
  sparklineData,
  isLoading,
}: MetricCardProps) => {
  if (isLoading) {
    return (
      <div className="bg-card p-4 rounded-lg shadow-md animate-pulse">
        <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
        <div className="h-8 bg-muted rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-muted rounded w-1/4"></div>
      </div>
    );
  }

  const isPositive = percentageChange >= 0;

  return (
    <div className="bg-card p-4 rounded-lg shadow-md">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <div className="mt-1 flex items-baseline">
        <p className="text-2xl font-semibold text-foreground">{value}</p>
        <p
          className={`ml-2 flex items-baseline text-sm font-semibold ${
            isPositive ? "text-green-600" : "text-destructive"
          }`}
        >
          {isPositive ? (
            <svg
              className="w-4 h-4 self-center"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg
              className="w-4 h-4 self-center"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
          <span>{Math.abs(percentageChange)}%</span>
        </p>
      </div>
      <div className="h-16 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparklineData}>
            <defs>
              <linearGradient id="color" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#8884d8"
              fillOpacity={1}
              fill="url(#color)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MetricCard;
