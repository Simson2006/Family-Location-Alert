
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";

import LocationForm from "../components/LocationForm.jsx";
import StatusMessage from "../components/StatusMessage.jsx";

import {
  getLocations,
  updateLocation,
  getErrorMessage
} from "../services/locationService.js";

export default function EditLocationPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const all = await getLocations();

        const found = all.find(
          (loc) => String(loc.id) === String(id)
        );

        if (!found) {
          setError("Location not found.");
          return;
        }

        setLocation(found);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  async function handleUpdate(values) {
    setSaving(true);
    setError("");

    try {
      await updateLocation(id, values);

      navigate("/locations", {
        state: {
          message: "Location updated successfully."
        }
      });
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Edit Location</h1>
          <p>Update this saved location</p>
        </div>

        <Link to="/locations" className="btn btn-secondary">
          <ArrowLeft size={16} /> Back
        </Link>
      </div>

      <StatusMessage type="error" message={error} />

      {loading ? (
        <div className="card loading-box">
          <Loader2 size={28} className="spin" />
          <p>Loading location...</p>
        </div>
      ) : location ? (
        <LocationForm
          initialValues={{
            place_name: location.place_name,
            latitude: String(location.latitude),
            longitude: String(location.longitude)
          }}
          onSubmit={handleUpdate}
          submitting={saving}
          submitLabel="Update"
          onCancel={() => navigate("/locations")}
        />
      ) : null}
    </div>
  );
}
