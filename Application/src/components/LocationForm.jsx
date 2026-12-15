import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import "./LocationForm.css";

const emptyValues = { name: "", latitude: "", longitude: "" };

// Returns an object of error messages. Empty object means the form is valid.
function validateLocation(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Location name is required.";
  }

  if (values.latitude === "" || isNaN(Number(values.latitude))) {
    errors.latitude = "Latitude must be a number.";
  } else if (Number(values.latitude) < -90 || Number(values.latitude) > 90) {
    errors.latitude = "Latitude must be between -90 and 90.";
  }

  if (values.longitude === "" || isNaN(Number(values.longitude))) {
    errors.longitude = "Longitude must be a number.";
  } else if (Number(values.longitude) < -180 || Number(values.longitude) > 180) {
    errors.longitude = "Longitude must be between -180 and 180.";
  }

  return errors;
}

export default function LocationForm({
  initialValues = emptyValues,
  onSubmit,
  onCancel,
  submitting = false,
  submitLabel = "Save",
}) {
  const [values, setValues] = useState({ ...emptyValues, ...initialValues });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const foundErrors = validateLocation(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    // Convert text inputs into numbers before sending to the API
    onSubmit({
      name: values.name.trim(),
      latitude: Number(values.latitude),
      longitude: Number(values.longitude),
    });
  }

  return (
    <form className="location-form card" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="name">Location Name</label>
        <input
          id="name"
          name="name"
          type="text"
          className={`form-input ${errors.name ? "invalid" : ""}`}
          value={values.name}
          onChange={handleChange}
          placeholder="e.g. Home, School"
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="latitude">Latitude</label>
        <input
          id="latitude"
          name="latitude"
          type="number"
          step="any"
          className={`form-input ${errors.latitude ? "invalid" : ""}`}
          value={values.latitude}
          onChange={handleChange}
          placeholder="-90 to 90"
        />
        {errors.latitude && <span className="field-error">{errors.latitude}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="longitude">Longitude</label>
        <input
          id="longitude"
          name="longitude"
          type="number"
          step="any"
          className={`form-input ${errors.longitude ? "invalid" : ""}`}
          value={values.longitude}
          onChange={handleChange}
          placeholder="-180 to 180"
        />
        {errors.longitude && <span className="field-error">{errors.longitude}</span>}
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? <Loader2 size={16} className="spin" /> : <Save size={16} />}
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
