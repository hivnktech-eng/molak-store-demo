const AdminBlogs = () => {
  return (
    <div className="vintage-card">
      <div className="flex justify-between items-center mb-md">
        <h3 style={{ fontFamily: 'var(--font-heading)' }}>Blogs & News</h3>
        <button className="btn-primary">Write Post</button>
      </div>
      <table className="admin-table w-full">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>The Magic of Oak Leaves</td><td>MOLAK Team</td><td><span className="badge badge-success">Published</span></td><td>Oct 12, 2026</td><td><button className="text-btn">Edit</button></td></tr>
          <tr><td>Upcoming Winter Collection</td><td>MOLAK Team</td><td><span className="badge badge-pending">Draft</span></td><td>-</td><td><button className="text-btn">Edit</button></td></tr>
        </tbody>
      </table>
    </div>
  );
};
export default AdminBlogs;
