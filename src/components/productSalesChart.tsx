"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type SaleData = {
  quantity: number;
  createdAt: string;
};

export default function ProductSalesChart({ data }: { data: SaleData[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center text-muted-foreground">
        No sales data available
      </div>
    );
  }

  // Transform backend data to chart format
  const chartData = data.map((sale) => {
    const timestamp = parseInt(sale.createdAt);
    const date = new Date(timestamp);
    const formattedDate = date.toISOString().slice(0, 10); // YYYY-MM-DD
    
    return {
      date: formattedDate,
      quantity: sale.quantity,
      displayDate: `${date.getMonth() + 1}/${date.getDate()}` // MM/DD for display
    };
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="w-full h-[300px]">
      <h3 className="text-lg font-medium mb-4">Sales Chart</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          width={500}
          height={300}
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tickFormatter={(value) => {
              const date = new Date(value);
              return `${date.getMonth() + 1}/${date.getDate()}`;
            }}
          />
          <YAxis />
          <Tooltip 
            labelFormatter={(value) => `Date: ${new Date(value as string).toLocaleDateString()}`}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="quantity"
            stroke="#8884d8"
            activeDot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
