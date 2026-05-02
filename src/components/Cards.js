function Cards() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-4 rounded shadow">
        <h4>Total Campaigns</h4>
        <p className="text-xl font-bold">6</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h4>Emails Sent</h4>
        <p className="text-xl font-bold">126,500</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h4>Open Rate</h4>
        <p className="text-xl font-bold">32%</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h4>Revenue</h4>
        <p className="text-xl font-bold">$64,750</p>
      </div>
    </div>
  );
}

export default Cards;