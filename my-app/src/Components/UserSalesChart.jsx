
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getData } from "../utils/api";

const UserSalesChart = () => {
  const [chartData, setChartData] = useState([]);

  const getTotalUserAndSaleByYear = async () => {
    try {
      const [userRes, saleRes] = await Promise.all([
        getData("/api/order/users"),
        getData("/api/order/sales"),
      ]);

      const users = userRes?.totalUser || [];
      const sales = saleRes?.monthlySale || [];

      const merged = users.map((u) => {
        const saleMatch = sales.find((s) => s.name === u.name);
        return {
          name: u.name,
          totalUser: parseInt(u.totalUser) || 0,
          totalSale: saleMatch ? parseInt(saleMatch.totalSale) || 0 : 0,
        };
      });

      // ✅ Sort by month order
      const monthOrder = [
        "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
        "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
      ];
      merged.sort((a, b) => monthOrder.indexOf(a.name) - monthOrder.indexOf(b.name));

      setChartData(merged);
    } catch (err) {
      console.error("Chart Data Fetch Error:", err);
    }
  };

  useEffect(() => {
    getTotalUserAndSaleByYear();
  }, []);

   

return (
    <section className="bg-white shadow-md p-6 mt-8 pb-10 rounded-lg mb-5">
      <div className="w-full h-[400px]">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Total Users & Total Sales
        </h2>

        <ResponsiveContainer width="100%" height="100%">
          {chartData && chartData.length > 0 ? (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#555" }} />
              <YAxis tick={{ fontSize: 12, fill: "#555" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1E293B",
                  color: "#fff",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#EAB308" }}
              />
              <Legend />

              {/* Blue bars for total users */}
              <Bar
                dataKey="totalUser"
                name="Total Users"
                fill="#3B82F6"
                barSize={30}
                radius={[5, 5, 0, 0]}
              />

              {/* Green line for total sales */}
              <Line
                type="monotone"
                dataKey="totalSale"
                name="Total Sales"
                stroke="#22C55E"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </BarChart>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-sm">
              No data available
            </div>
          )}
        </ResponsiveContainer>
      </div>
    </section>
  );

};

export default UserSalesChart;

