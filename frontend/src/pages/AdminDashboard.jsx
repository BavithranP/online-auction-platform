
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div>
      <h1>Admin Dashboard</h1>

      <p>Welcome to Online Auction Platform Admin Panel.</p>

      <hr />

      <h2>Admin Management</h2>

      <div>
        <h3>Manage Users</h3>
        <p>View and manage registered users.</p>

        <Link to="/manage-users">
          <button type="button">Manage Users</button>
        </Link>
      </div>

      <hr />

      <div>
        <h3>Manage Auctions</h3>
        <p>Add, edit, delete and manage all auction products.</p>

        <Link to="/manage-auctions">
          <button type="button">Manage Auctions</button>
        </Link>
      </div>

      <hr />

      <div>
        <h3>Manage Bids</h3>
        <p>Review auction bidding activity.</p>

        <Link to="/manage-bids">
          <button type="button">Manage Bids</button>
        </Link>
      </div>

      <hr />

      <div>
        <h3>Winner Management</h3>
        <p>Manage auction winner details.</p>

        <Link to="/won-auctions">
          <button type="button">Manage Winners</button>
        </Link>
      </div>

      <hr />

      <Link to="/login">Logout</Link>
    </div>
  );
}
