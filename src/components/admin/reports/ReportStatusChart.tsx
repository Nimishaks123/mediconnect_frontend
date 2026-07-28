import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

interface ReportStatusChartProps {
  data: Record<string, number>;
}

const COLORS = ["#0ea5e9", "#22c55e", "#eab308", "#ef4444", "#a855f7", "#64748b"];

const formatStatusLabel = (key: string) => {
  switch (key) {
    case "completed": return "Completed";
    case "cancelled": return "Cancelled";
    case "confirmed": return "Confirmed";
    case "rescheduled": return "Rescheduled";
    case "inProgress": return "In Progress";
    case "noSession": return "No Session";
    case "paymentPending": return "Payment Pending";
    default: return key.charAt(0).toUpperCase() + key.slice(1);
  }
};

export default function ReportStatusChart({ data }: ReportStatusChartProps) {
  const chartItems = Object.entries(data)
    .filter(([_, count]) => count > 0)
    .map(([statusKey, count]) => ({
      statusKey,
      name: formatStatusLabel(statusKey),
      count,
    }));

  const renderLegendText = (value: string, entry: any) => {
    const count = entry?.payload?.count ?? 0;
    return `${value} (${count})`;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Appointment Status Breakdown
      </h2>

      {chartItems.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-gray-400 text-sm font-semibold">
          No appointment status data recorded.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
            <Pie
              data={chartItems}
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="count"
              nameKey="name"
              cx="50%"
              cy="50%"
            >
              {chartItems.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [value, String(name)]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
            <Legend verticalAlign="bottom" formatter={renderLegendText} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
