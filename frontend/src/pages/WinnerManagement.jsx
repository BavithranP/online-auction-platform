
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function WinnerManagement() {
  const [wonAuctions, setWonAuctions] = useState([]);

  useEffect(() => {
    const loadWonAuctions = () => {
      const savedBids = JSON.parse(
        localStorage.getItem("myBids") || "[]"
      );

      const wonBids = savedBids.filter(
        (bid) => bid.status === "Won"
      );

      setWonAuctions(wonBids);
    };

    loadWonAuctions();

    window.addEventListener("storage", loadWonAuctions);

    return () => {
      window.removeEventListener("storage", loadWonAuctions);
    };
  }, []);

  return (
    <div>
      <h1>Won Auctions</h1>

      <p>View the auctions you have won.</p>

      <Link to="/dashboard">
        Back to Dashboard
      </Link>

      <hr />

      <h2>Winning History</h2>

      <p>Total Won Auctions: {wonAuctions.length}</p>

      {wonAuctions.length === 0 ? (
        <p>You have not won any auctions yet.</p>
      ) : (
        wonAuctions.map((auction) => (
          <div key={auction.id}>
            <hr />

            <h3>{auction.product}</h3>

            <p>
              Winning Bid: ₹
              {Number(auction.bidAmount).toLocaleString("en-IN")}
            </p>

            <p>
              Status: {auction.status}
            </p>

            <p>
              Bid ID: {auction.id}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}
    