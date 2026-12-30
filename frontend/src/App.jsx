
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import AuctionList from "./pages/AuctionList";
import MyBids from "./pages/MyBids";
import WinnerManagement from "./pages/WinnerManagement";

import AuctionDetails from "./pages/AuctionDetails";
import PlaceBid from "./pages/PlaceBid";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManageAuctions from "./pages/ManageAuctions";
import ManageBids from "./pages/ManageBids";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Page */}
        <Route
          path="/"
          element={<Navigate to="/register" replace />}
        />

        {/* User Register */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* User Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* User Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Active Auctions */}
        <Route
          path="/auctions"
          element={<AuctionList />}
        />

        {/* My Bids */}
        <Route
          path="/my-bids"
          element={<MyBids />}
        />

        {/* Won Auctions */}
        <Route
          path="/won-auctions"
          element={<WinnerManagement />}
        />

        {/* Auction Details */}
        <Route
          path="/auction-details/:id"
          element={<AuctionDetails />}
        />

        {/* Place Bid */}
        <Route
          path="/place-bid/:id"
          element={<PlaceBid />}
        />

        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        {/* Manage Users */}
        <Route
          path="/manage-users"
          element={<ManageUsers />}
        />

        {/* Manage Auctions */}
        <Route
          path="/manage-auctions"
          element={<ManageAuctions />}
        />

        {/* Manage Bids */}
        <Route
          path="/manage-bids"
          element={<ManageBids />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
