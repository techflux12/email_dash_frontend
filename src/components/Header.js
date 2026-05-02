import { useState } from "react";
import axios from "axios";

function Header() {
  const [form, setForm] = useState({
    campaign: "",
    emailsSent: "",
    opens: "",
    clicks: "",
    revenue: "",
  });

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/add", form);
    window.location.reload();
  };

  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="flex gap-2">
        <input placeholder="Campaign" onChange={(e) => setForm({ ...form, campaign: e.target.value })} />
        <input placeholder="Emails" onChange={(e) => setForm({ ...form, emailsSent: e.target.value })} />
        <input placeholder="Opens" onChange={(e) => setForm({ ...form, opens: e.target.value })} />
        <input placeholder="Clicks" onChange={(e) => setForm({ ...form, clicks: e.target.value })} />
        <input placeholder="Revenue" onChange={(e) => setForm({ ...form, revenue: e.target.value })} />

        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4">
          Add
        </button>
      </div>
    </div>
  );
}

export default Header;