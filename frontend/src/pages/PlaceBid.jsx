
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function PlaceBid() {
  const { id } = useParams();

  const [bidAmount, setBidAmount] = useState("");

  const savedAuctions = localStorage.getItem("auctions");

  const auctions = savedAuctions
    ? JSON.parse(savedAuctions)
    : [];

  const auction = auctions.find(
    (item) => Number(item.id) === Number(id)
  );

  const handleBid = (e) => {
    e.preventDefault();

    if (!auction) {
      alert("Auction not found!");
      return;
    }

    const amount = Number(bidAmount);

    if (
      !Number.isFinite(amount) ||
      amount <= Number(auction.currentBid)
    ) {
      alert("Your bid must be higher than the current highest bid!");
      return;
    }

    const existingBids = JSON.parse(
      localStorage.getItem("myBids") || "[]"
    );

    const newBid = {
      id: Date.now(),
      auctionId: auction.id,
      product: auction.name,
      bidAmount: amount,
      status: "Pending"
    };

    const updatedBids = [...existingBids, newBid];

    localStorage.setItem(
      "myBids",
      JSON.stringify(updatedBids)
    );

    const updatedAuctions = auctions.map((item) =>
      Number(item.id) === Number(auction.id)
        ? { ...item, currentBid: amount }
        : item
    );

    localStorage.setItem(
      "auctions",
      JSON.stringify(updatedAuctions)
    );

    alert("Your bid has been submitted successfully!");

    setBidAmount("");
    window.location.href = "/my-bids";
  };

  if (!auction) {
    return (
      <div>
        <h2>Auction Not Found</h2>
        <Link to="/auctions">Back to Auctions</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Place Your Bid</h1>

      <Link to="/auctions">Back to Auctions</Link>

      <hr />

      <h2>{auction.name}</h2>

      <p>
        Current Highest Bid: ₹
        {Number(auction.currentBid).toLocaleString("en-IN")}
      </p>

      <form onSubmit={handleBid}>
        <label>Enter Your Bid Amount</label>

        <br />

        <input
          type="number"
          min={Number(auction.currentBid) + 1}
          placeholder="Enter bid amount"
          value={bidAmount}
          onChange={(e) => setBidAmount(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">
          Submit Bid
        </button>
      </form>
    </div>
  );
}
