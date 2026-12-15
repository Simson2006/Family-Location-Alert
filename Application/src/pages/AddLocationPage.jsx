import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import LocationForm from "../components/LocationForm.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { addLocation, getErrorMessage } from "../services/locationService.js";

export default function AddLocationPage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave(values) {
    setSaving(true);
    setError("");
    try {
      await addLocation(values); // POST /locations
      navigate("/locations", { state: { message: "Location saved successfully." } });
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Add Location</h1>
          <p>Save a new location for your family</p>
        </div>
        <Link to="/locations" className="btn btn-secondary">
          <ArrowLeft size={16} /> Back
        </Link>
      </div>

      <StatusMessage type="error" message={error} />

      <LocationForm
        onSubmit={handleSave}
        submitting={saving}
        submitLabel="Save"
        onCancel={() => navigate("/locations")}
      />
    </div>
  );
}
