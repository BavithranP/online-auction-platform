
import { useEffect, useState } from "react";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const savedUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );

    setUsers(savedUsers);
  }, []);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    const updatedUsers = users.filter(
      (user) => user.id !== id
    );

    localStorage.setItem(
      "registeredUsers",
      JSON.stringify(updatedUsers)
    );

    setUsers(updatedUsers);

    alert("User deleted successfully!");
  };

  return (
    <div>
      <h2>Admin Dashboard - Manage Users</h2>

      <p>Total Registered Users: {users.length}</p>

      {users.length === 0 ? (
        <p>No Users Found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Full Name</th>
              <th>Email Address</th>
              <th>Phone Number</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
