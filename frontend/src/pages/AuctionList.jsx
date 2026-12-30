
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const defaultAuctions = [
  {
    id: 1,
    name: "Apple MacBook Pro",
    description: "Powerful laptop for work and creativity.",
    startingPrice: 50000,
    currentBid: 65000,
    endDate: "2027-01-05",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
  },
  {
    id: 2,
    name: "Canon DSLR Camera",
    description: "Professional camera for photography.",
    startingPrice: 25000,
    currentBid: 32000,
    endDate: "2027-01-08",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    id: 3,
    name: "Luxury Wrist Watch",
    description: "Elegant classic wrist watch.",
    startingPrice: 10000,
    currentBid: 15000,
    endDate: "2027-01-10",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  }
];

export default function AuctionList() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const savedAuctions = localStorage.getItem("auctions");

  const auctions = savedAuctions
    ? JSON.parse(savedAuctions)
    : defaultAuctions;

  const filteredAuctions = auctions.filter((auction) =>
    auction.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Active Auctions</h1>

      <p>Explore available products and participate in auctions.</p>

      <Link to="/dashboard">Back to Dashboard</Link>

      <hr />

      <input
        type="text"
        placeholder="Search auction products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Available Auctions</h2>

      <p>Total Auctions: {filteredAuctions.length}</p>

      {filteredAuctions.length === 0 ? (
        <p>No auctions found.</p>
      ) : (
        filteredAuctions.map((auction) => (
          <div key={auction.id}>
            <hr />

            <img
              src={auction.image}
              alt={auction.name}
              width="250"
            />

            <h3>{auction.name}</h3>

            <p>{auction.description}</p>

            <p>
              Starting Price: ₹
              {Number(auction.startingPrice).toLocaleString("en-IN")}
            </p>

            <p>
              Current Highest Bid: ₹
              {Number(auction.currentBid).toLocaleString("en-IN")}
            </p>

            <p>Auction Ends: {auction.endDate}</p>

            <button
              type="button"
              onClick={() =>
                navigate(`/auction-details/${auction.id}`)
              }
            >
              View Details
            </button>

            <button
              type="button"
              onClick={() =>
                navigate(`/place-bid/${auction.id}`)
              }
            >
              Place Bid
            </button>
          </div>
        ))
      )}
    </div>
  );
}
