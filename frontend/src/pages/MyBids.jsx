
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function MyBids() {
  const [bids, setBids] = useState([]);

  useEffect(() => {
    const savedBids = JSON.parse(
      localStorage.getItem("myBids") || "[]"
    );

    setBids(savedBids);
  }, []);

  return (
    <div>
      <h1>My Bids</h1>

      <p>Track all your bidding activities.</p>

      <Link to="/dashboard">
        Back to Dashboard
      </Link>

      <hr />

      <h2>My Bidding History</h2>

      <p>Total Bids: {bids.length}</p>

      {bids.length === 0 ? (
        <p>You have not placed any bids yet.</p>
      ) : (
        bids.map((bid) => (
          <div key={bid.id}>
            <hr />

            <h3>{bid.product}</h3>

            <p>
              Your Bid Amount: ₹
              {Number(bid.bidAmount).toLocaleString("en-IN")}
            </p>

            <p>Status: {bid.status}</p>

            <p>
              Bid ID: {bid.id}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}
