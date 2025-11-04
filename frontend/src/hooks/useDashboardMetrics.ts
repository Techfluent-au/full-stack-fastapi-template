import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchDashboardMetrics = async (dateRange: string) => {
  // In a real application, you would make an API call here.
  // For now, we'll just return the mock data.
  // The dateRange parameter would be used to filter the data.
  const { data } = await axios.get(`/api/dashboard-metrics?dateRange=${dateRange}`);
  return data;
};

const useDashboardMetrics = (dateRange: string) => {
  return useQuery({
    queryKey: ["dashboardMetrics", dateRange],
    queryFn: () => fetchDashboardMetrics(dateRange),
    retry: 3,
  });
};

export default useDashboardMetrics;
