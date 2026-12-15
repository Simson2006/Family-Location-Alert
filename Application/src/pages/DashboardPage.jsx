import { Link } from "react-router-dom";
import { Loader2, MapPin, Plus, RefreshCw } from "lucide-react";
import useLocations from "../hooks/useLocations.js";
import LocationTable from "../components/LocationTable.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import "./DashboardPage.css";

export default function DashboardPage() {
  const {
    locations,
    loading,
    error,
    successMessage,
    deletingId,
    fetchLocations,
    removeLocation,
  } = useLocations();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your family's saved locations</p>
        </div>
        <Link to="/locations/new" className="btn btn-primary">
          <Plus size={18} /> Add Location
        </Link>
      </div>

      <StatusMessage type="success" message={successMessage} />
      <StatusMessage type="error" message={error} />

      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-icon">
            <MapPin size={24} />
          </div>
          <div>
            <p className="stat-label">Total Locations</p>
            <h2 className="stat-value">{loading ? "..." : locations.length}</h2>
          </div>
        </div>
      </div>

      <div className="section-header">
        <h3>Saved Locations</h3>
        <button className="btn btn-secondary btn-small" onClick={fetchLocations} disabled={loading}>
          {loading ? <Loader2 size={14} className="spin" /> : <RefreshCw size={14} />}
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="card loading-box">
          <Loader2 size={28} className="spin" />
          <p>Loading locations...</p>
        </div>
      ) : (
        <LocationTable locations={locations} onDelete={removeLocation} deletingId={deletingId} />
      )}
    </div>
  );
}
