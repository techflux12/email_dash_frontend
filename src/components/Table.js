import { useEffect, useState } from "react";
import axios from "axios";

function Table({ setEditData, setShowModal }) {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/campaign");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteCampaign = async (id) => {
    await axios.delete(`http://localhost:5000/api/campaign/${id}`);
    fetchData();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      <h3 className="mb-4 font-semibold">Campaigns</h3>

      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-500">
            <th>Name</th>
            <th>Emails</th>
            <th>Opens</th>
            <th>Clicks</th>
            <th>Revenue</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((c) => (
            <tr key={c._id} className="border-t">
              <td>{c.name}</td>
              <td>{c.emailsSent}</td>
              <td>{c.opens}</td>
              <td>{c.clicks}</td>
              <td>${c.revenue}</td>

              <td className="flex gap-2">
                <button
                  onClick={() => {
                    setEditData(c);
                    setShowModal(true);
                  }}
                  className="bg-yellow-400 px-2 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteCampaign(c._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;