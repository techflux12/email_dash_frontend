import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { campaign: "Summer", revenue: 18000 },
  { campaign: "Festive", revenue: 12000 },
  { campaign: "Launch", revenue: 10000 },
];

function ChartComponent() {
  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h3 className="mb-4 font-bold">Revenue Overview</h3>
      <BarChart width={500} height={300} data={data}>
        <XAxis dataKey="campaign" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="revenue" />
      </BarChart>
    </div>
  );
}

export default ChartComponent;