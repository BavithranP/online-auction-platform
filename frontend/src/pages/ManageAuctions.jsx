
import { useState } from "react";
import { Link } from "react-router-dom";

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

function getAuctions() {
  const saved = localStorage.getItem("auctions");

  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : defaultAuctions;
    } catch {
      return defaultAuctions;
    }
  }

  localStorage.setItem("auctions", JSON.stringify(defaultAuctions));
  return defaultAuctions;
}

export default function ManageAuctions() {
  const [auctions, setAuctions] = useState(getAuctions);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    startingPrice: "",
    endDate: "",
    image: ""
  });

  const saveAuctions = (updatedAuctions) => {
    setAuctions(updatedAuctions);
    localStorage.setItem("auctions", JSON.stringify(updatedAuctions));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const price = Number(form.startingPrice);

    if (!Number.isFinite(price) || price <= 0) {
      alert("Enter a valid starting price.");
      return;
    }

    if (form.endDate < new Date().toISOString().split("T")[0]) {
      alert("Auction end date cannot be in the past.");
      return;
    }

    if (editingId !== null) {
      const updatedAuctions = auctions.map((auction) =>
        auction.id === editingId
          ? {
              ...auction,
              name: form.name,
              description: form.description,
              startingPrice: price,
              currentBid:
                Math.max(auction.currentBid || 0, price),
              endDate: form.endDate,
              image: form.image
            }
          : auction
      );

      saveAuctions(updatedAuctions);
      alert("Auction updated successfully!");
    } else {
      const newAuction = {
        id: Date.now(),
        name: form.name,
        description: form.description,
        startingPrice: price,
        currentBid: price,
        endDate: form.endDate,
        image: form.image
      };

      saveAuctions([...auctions, newAuction]);
      alert("Auction added successfully!");
    }

    resetForm();
  };

  const handleEdit = (auction) => {
    setEditingId(auction.id);

    setForm({
      name: auction.name,
      description: auction.description,
      startingPrice: String(auction.startingPrice),
      endDate: auction.endDate,
      image: auction.image
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this auction?"
    );

    if (!confirmDelete) return;

    const updatedAuctions = auctions.filter(
      (auction) => auction.id !== id
    );

    saveAuctions(updatedAuctions);
    alert("Auction deleted successfully!");

    if (editingId === id) {
      resetForm();
    }
  };

  const resetForm = () => {
    setEditingId(null);

    setForm({
      name: "",
      description: "",
      startingPrice: "",
      endDate: "",
      image: ""
    });
  };

  return (
    <div>
      <h1>Manage Auctions</h1>

      <Link to="/admin-dashboard">
        Back to Admin Dashboard
      </Link>

      <hr />

      <h2>
        {editingId !== null ? "Edit Auction" : "Add New Auction"}
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Auction Name</label>
        <br />
        <input
          type="text"
          name="name"
          placeholder="Enter auction name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Description</label>
        <br />
        <textarea
          name="description"
          placeholder="Enter auction description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Starting Price</label>
        <br />
        <input
          type="number"
          name="startingPrice"
          min="1"
          placeholder="Enter starting price"
          value={form.startingPrice}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Auction End Date</label>
        <br />
        <input
          type="date"
          name="endDate"
          min={new Date().toISOString().split("T")[0]}
          value={form.endDate}
          onChange={handleChange}
          required
        />

        <br /><br />

        <label>Image URL</label>
        <br />
        <input
          type="url"
          name="image"
          placeholder="Enter product image URL"
          value={form.image}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          {editingId !== null ? "Update Auction" : "Add Auction"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      <hr />

      <h2>All Auctions</h2>

      <p>Total Auctions: {auctions.length}</p>

      {auctions.length === 0 ? (
        <p>No auctions available.</p>
      ) : (
        auctions.map((auction) => (
          <div key={auction.id}>
            <hr />

            <img
              src={auction.image}
              alt={auction.name}
              width="200"
            />

            <h3>{auction.name}</h3>

            <p>{auction.description}</p>

            <p>
              Starting Price: ₹
              {auction.startingPrice.toLocaleString("en-IN")}
            </p>

            <p>
              Current Bid: ₹
              {auction.currentBid.toLocaleString("en-IN")}
            </p>

            <p>Auction Ends: {auction.endDate}</p>

            <button
              type="button"
              onClick={() => handleEdit(auction)}
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => handleDelete(auction.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}
