
import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import "./LocationForm.css";

const emptyValues = {
  place_name: "",
  latitude: "",
  longitude: ""
};

function validateLocation(values) {
  const errors = {};

  if (!values.place_name.trim()) {
    errors.place_name = "Location name is required.";
  } else if (values.place_name.trim().length < 3 || values.place_name.trim().length > 100) {
    errors.place_name = "Location name must be between 3 and 100 characters.";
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
  submitLabel = "Save"
}) {
  const [values, setValues] = useState({
    ...emptyValues,
    ...initialValues
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear the field's error when the user edits it.
    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const foundErrors = validateLocation(values);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      return;
    }

    onSubmit({
      place_name: values.place_name.trim(),
      latitude: Number(values.latitude),
      longitude: Number(values.longitude)
    });
  }

  return (
    <form
      className="location-form card"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-group">
        <label htmlFor="place_name">Location Name</label>

        <input
          id="place_name"
          name="place_name"
          type="text"
          className={`form-input ${errors.place_name ? "invalid" : ""}`}
          value={values.place_name}
          onChange={handleChange}
          placeholder="e.g. Home, School"
          maxLength={100}
          disabled={submitting}
        />

        {errors.place_name && (
          <span className="field-error">{errors.place_name}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="latitude">Latitude</label>

        <input
          id="latitude"
          name="latitude"
          type="number"
          step="any"
          min="-90"
          max="90"
          className={`form-input ${errors.latitude ? "invalid" : ""}`}
          value={values.latitude}
          onChange={handleChange}
          placeholder="-90 to 90"
          disabled={submitting}
        />

        {errors.latitude && (
          <span className="field-error">{errors.latitude}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="longitude">Longitude</label>

        <input
          id="longitude"
          name="longitude"
          type="number"
          step="any"
          min="-180"
          max="180"
          className={`form-input ${errors.longitude ? "invalid" : ""}`}
          value={values.longitude}
          onChange={handleChange}
          placeholder="-180 to 180"
          disabled={submitting}
        />

        {errors.longitude && (
          <span className="field-error">{errors.longitude}</span>
        )}
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? (
            <Loader2 size={16} className="spin" />
          ) : (
            <Save size={16} />
          )}

          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
