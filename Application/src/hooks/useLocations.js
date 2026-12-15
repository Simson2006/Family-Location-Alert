import { useCallback, useEffect, useState } from "react";
import { getLocations, deleteLocation, getErrorMessage } from "../services/locationService.js";

// Shared logic for loading, refreshing, and deleting locations
export default function useLocations() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchLocations = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getLocations();
      setLocations(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  async function removeLocation(id) {
    if (!window.confirm("Are you sure you want to delete this location?")) return;

    setDeletingId(id);
    setError("");
    setSuccessMessage("");
    try {
      await deleteLocation(id);
      setSuccessMessage("Location deleted successfully.");
      await fetchLocations(); // refresh the list after deleting
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  }

  return {
    locations,
    loading,
    error,
    successMessage,
    setSuccessMessage,
    deletingId,
    fetchLocations,
    removeLocation,
  };
}
