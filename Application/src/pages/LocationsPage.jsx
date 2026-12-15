import { useEffect } from "react";
import { Link, useLocation as useRouterLocation } from "react-router-dom";
import { Loader2, Plus, RefreshCw } from "lucide-react";
import useLocations from "../hooks/useLocations.js";
import LocationTable from "../components/LocationTable.jsx";
import StatusMessage from "../components/StatusMessage.jsx";

export default function LocationsPage() {
  const routerLocation = useRouterLocation();
  const {
    locations,
    loading,
    error,
    successMessage,
    setSuccessMessage,
    deletingId,
    fetchLocations,
    removeLocation,
  } = useLocations();

  // Show a message passed from the Add or Edit page after saving
  useEffect(() => {
    if (routerLocation.state?.message) {
      setSuccessMessage(routerLocation.state.message);
    }
  }, [routerLocation.state, setSuccessMessage]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Locations</h1>
          <p>All saved family locations</p>
        </div>
        <Link to="/locations/new" className="btn btn-primary">
          <Plus size={18} /> Add Location
        </Link>
      </div>

      <StatusMessage type="success" message={successMessage} />
      <StatusMessage type="error" message={error} />

      <div className="section-header">
        <h3>{loading ? "Loading..." : `${locations.length} saved`}</h3>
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
