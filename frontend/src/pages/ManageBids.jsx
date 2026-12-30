
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ManageBids() {
  const [bids, setBids] = useState([]);

  useEffect(() => {
    const savedBids = JSON.parse(
      localStorage.getItem("myBids") || "[]"
    );

    setBids(savedBids);
  }, []);

  const updateStatus = (id, newStatus) => {
    let updatedBids;

    if (newStatus === "Won") {
      const selectedBid = bids.find(
        (bid) => bid.id === id
      );

      if (!selectedBid) return;

      updatedBids = bids.map((bid) => {
        if (bid.auctionId === selectedBid.auctionId) {
          return {
            ...bid,
            status: bid.id === id ? "Won" : "Lost"
          };
        }

        return bid;
      });
    } else {
      updatedBids = bids.map((bid) =>
        bid.id === id
          ? { ...bid, status: newStatus }
          : bid
      );
    }

    setBids(updatedBids);

    localStorage.setItem(
      "myBids",
      JSON.stringify(updatedBids)
    );

    alert(
      newStatus === "Won"
        ? "Winner selected successfully! Other bids are marked as Lost."
        : `Bid status updated to ${newStatus}!`
    );
  };

  return (
    <div>
      <h1>Manage Bids</h1>

      <p>View and manage all user bidding activities.</p>

      <Link to="/admin-dashboard">
        Back to Admin Dashboard
      </Link>

      <hr />

      <h2>All Bids</h2>

      <p>Total Bids: {bids.length}</p>

      {bids.length === 0 ? (
        <p>No bids available.</p>
      ) : (
        bids.map((bid) => (
          <div key={bid.id}>
            <hr />

            <h3>{bid.product}</h3>

            <p>
              Bid Amount: ₹
              {Number(bid.bidAmount).toLocaleString("en-IN")}
            </p>

            <p>Status: {bid.status}</p>

            <label>Update Bid Status</label>

            <br />

            <select
              value={bid.status}
              onChange={(e) =>
                updateStatus(bid.id, e.target.value)
              }
            >
              <option value="Pending">Pending</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
            </select>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}
