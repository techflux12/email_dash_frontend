import React, { useState, useEffect } from "react";
import axios from "axios";

export default function CampaignModal({ isOpen, onClose, refresh, editData }) {
  const [form, setForm] = useState({
    name: "",
    emailsSent: "",
    opens: "",
    clicks: "",
    revenue: ""
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (editData) {
      await axios.put(`http://localhost:5000/api/campaign/${editData._id}`, form);
    } else {
      await axios.post("http://localhost:5000/api/campaign", form);
    }

    refresh();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

      <div className="bg-white p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold mb-4">
          {editData ? "Edit Campaign" : "Add Campaign"}
        </h2>

        {["name", "emailsSent", "opens", "clicks", "revenue"].map((field) => (
          <input
            key={field}
            name={field}
            placeholder={field}
            value={form[field]}
            onChange={handleChange}
            className="w-full mb-2 p-2 border rounded"
          />
        ))}

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="border px-4 py-2 rounded">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      </div>

    </div>
  );
}