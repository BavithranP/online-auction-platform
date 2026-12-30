
import { Link, useParams, useNavigate } from "react-router-dom";

export default function AuctionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const savedAuctions = localStorage.getItem("auctions");

  const auctions = savedAuctions
    ? JSON.parse(savedAuctions)
    : [];

  const auction = auctions.find(
    (item) => item.id === Number(id)
  );

  if (!auction) {
    return (
      <div>
        <h2>Auction Not Found</h2>

        <Link to="/auctions">
          Back to Auctions
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Auction Details</h1>

      <Link to="/auctions">
        Back to Auctions
      </Link>

      <hr />

      <img
        src={auction.image}
        alt={auction.name}
        width="300"
      />

      <h2>{auction.name}</h2>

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
          navigate(`/place-bid/${auction.id}`)
        }
      >
        Place Bid
      </button>
    </div>
  );
}
