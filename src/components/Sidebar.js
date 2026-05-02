function Sidebar() {
  return (
    <div className="w-64 h-screen bg-blue-900 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">EmailDash</h2>
      <ul>
        <li className="mb-4 hover:text-gray-300 cursor-pointer">Dashboard</li>
        <li className="mb-4 hover:text-gray-300 cursor-pointer">Campaigns</li>
        <li className="mb-4 hover:text-gray-300 cursor-pointer">Reports</li>
        <li className="mb-4 hover:text-gray-300 cursor-pointer">Settings</li>
      </ul>
    </div>
  );
}

export default Sidebar;