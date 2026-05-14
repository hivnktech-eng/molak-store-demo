const AdminUsers = () => {
  return (
    <div className="vintage-card">
      <div className="flex justify-between items-center mb-md">
        <h3 style={{ fontFamily: 'var(--font-heading)' }}>Manage Users</h3>
        <button className="btn-primary">Add User</button>
      </div>
      <table className="admin-table w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Jane Doe</td><td>jane@example.com</td><td>Customer</td><td>Oct 12, 2026</td><td><button className="text-btn">Edit</button></td></tr>
          <tr><td>Drashti Vora</td><td>admin@molak.com</td><td>Admin</td><td>Jan 01, 2026</td><td><button className="text-btn">Edit</button></td></tr>
        </tbody>
      </table>
    </div>
  );
};
export default AdminUsers;
