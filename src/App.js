import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from "recharts";
import { Mail, DollarSign, MousePointerClick } from "lucide-react";

import Table from "./components/Table";
import CampaignModal from "./components/CampaignModal";

export default function App() {
  const [data, setData] = useState({});
  const [campaigns, setCampaigns] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/dashboard");
    setData(res.data);
    setCampaigns(res.data.chartData || []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-indigo-800 to-blue-900 text-white p-6">
        <h2 className="text-2xl font-bold mb-10">EmailDash</h2>

        <ul className="space-y-5">
          <li className="bg-indigo-600 p-2 rounded">Dashboard</li>
          <li>Campaigns</li>
          <li>Reports</li>
          <li>Settings</li>
        </ul>
      </div>

      {/* Main */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Welcome, Admin 👋</h1>

          <button
            onClick={() => {
              setEditData(null);
              setShowModal(true);
            }}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            + Add Campaign
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">

          <Card title="Emails Sent" value={data?.emails} icon={<Mail />} />
          <Card title="Open Rate" value={data?.openRate} icon={<MousePointerClick />} />
          <Card title="Revenue" value={`$${data?.revenue}`} icon={<DollarSign />} />
          <Card title="Campaigns" value={data?.campaigns} />

        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h3 className="mb-4 font-semibold">Revenue Overview</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={campaigns}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Table */}
        <Table
          setEditData={setEditData}
          setShowModal={setShowModal}
        />

        {/* Modal */}
        <CampaignModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          refresh={fetchData}
          editData={editData}
        />

      </div>
    </div>
  );
}

// Card Component
function Card({ title, value, icon }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
      <div className="text-blue-500">{icon}</div>
      <div>
        <p className="text-gray-500">{title}</p>
        <h2 className="text-xl font-bold">{value || 0}</h2>
      </div>
    </div>
  );
}