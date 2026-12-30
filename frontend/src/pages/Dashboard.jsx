
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h1>Online Auction Platform</h1>

      <h2>Dashboard</h2>

      <p>Welcome to your Auction Dashboard!</p>

      <hr />

      <div>
        <h3>Active Auctions</h3>
        <p>Explore currently available auctions.</p>
        <Link to="/auctions">
          View Active Auctions
        </Link>
      </div>

      <hr />

      <div>
        <h3>My Bids</h3>
        <p>View and track your bidding activity.</p>
        <Link to="/my-bids">
          View My Bids
        </Link>
      </div>

      <hr />

      <div>
        <h3>Won Auctions</h3>
        <p>View the auctions you have won.</p>
        <Link to="/won-auctions">
          View Won Auctions
        </Link>
      </div>
    </div>
  );
}
