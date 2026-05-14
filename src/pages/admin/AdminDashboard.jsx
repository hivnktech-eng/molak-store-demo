import { CurrencyDollar, Users, ShoppingBag, ArrowUpRight } from 'phosphor-react';

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Revenue', value: '₹12,45,500', icon: <CurrencyDollar size={24} weight="light" /> },
    { title: 'Active Users', value: '1,240', icon: <Users size={24} weight="light" /> },
    { title: 'New Orders', value: '45', icon: <ShoppingBag size={24} weight="light" /> },
  ];

  return (
    <div className="admin-dashboard">
      <div className="stats-grid grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card vintage-card flex justify-between items-center">
            <div>
              <h3 className="stat-title">{stat.title}</h3>
              <p className="stat-value">{stat.value}</p>
            </div>
            <div className="stat-icon flex items-center justify-center">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content grid mt-xl">
        <div className="vintage-card">
          <h3 className="mb-md">Recent Orders</h3>
          <table className="admin-table w-full">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>#ORD-001</td><td>Jane Doe</td><td><span className="badge badge-success">Shipped</span></td><td>₹4,200</td></tr>
              <tr><td>#ORD-002</td><td>John Smith</td><td><span className="badge badge-pending">Processing</span></td><td>₹2,500</td></tr>
              <tr><td>#ORD-003</td><td>Emily R.</td><td><span className="badge badge-success">Shipped</span></td><td>₹8,500</td></tr>
            </tbody>
          </table>
        </div>

        <div className="vintage-card">
          <h3 className="mb-md">Quick Actions</h3>
          <div className="flex-col gap-sm">
            <button className="btn-secondary w-full text-left flex justify-between">Add New Product <ArrowUpRight size={16}/></button>
            <button className="btn-secondary w-full text-left flex justify-between">Create Coupon <ArrowUpRight size={16}/></button>
            <button className="btn-secondary w-full text-left flex justify-between">Write Blog Post <ArrowUpRight size={16}/></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
