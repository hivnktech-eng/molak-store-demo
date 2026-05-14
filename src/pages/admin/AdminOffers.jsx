const AdminOffers = () => {
  return (
    <div className="vintage-card">
      <div className="flex justify-between items-center mb-md">
        <h3 style={{ fontFamily: 'var(--font-heading)' }}>Offers & Coupons</h3>
        <button className="btn-primary">Create Coupon</button>
      </div>
      <table className="admin-table w-full">
        <thead>
          <tr>
            <th>Code</th>
            <th>Discount</th>
            <th>Status</th>
            <th>Uses</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>WELCOME10</td><td>10% OFF</td><td><span className="badge badge-success">Active</span></td><td>145</td><td><button className="text-btn">Edit</button></td></tr>
          <tr><td>AUTUMN26</td><td>₹500 OFF</td><td><span className="badge badge-pending">Expired</span></td><td>310</td><td><button className="text-btn">Edit</button></td></tr>
        </tbody>
      </table>
    </div>
  );
};
export default AdminOffers;
