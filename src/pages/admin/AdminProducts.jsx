const AdminProducts = () => {
  return (
    <div className="vintage-card">
      <div className="flex justify-between items-center mb-md">
        <h3 style={{ fontFamily: 'var(--font-heading)' }}>Manage Products</h3>
        <button className="btn-primary">Add Product</button>
      </div>
      <table className="admin-table w-full">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Vintage Oak Leaf Shirt</td><td>Shirts</td><td>₹2,500</td><td>12</td><td><button className="text-btn">Edit</button></td></tr>
          <tr><td>Sepia Fern Dress</td><td>Dresses</td><td>₹4,200</td><td>4</td><td><button className="text-btn">Edit</button></td></tr>
        </tbody>
      </table>
    </div>
  );
};
export default AdminProducts;
