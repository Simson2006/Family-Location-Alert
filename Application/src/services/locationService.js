import axios from "axios";

// Base URL comes from .env (VITE_API_URL). Restart `npm run dev` after changing it.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials:true ,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// GET /locations - returns an array of locations
export async function getLocations() {
  const response = await api.get("/locations");
  const data = response.data;
  return Array.isArray(data) ? data : data.locations ?? [];
}

// POST /locations - add a new location
export async function addLocation(location) {
  const response = await api.post("/locations", location);
  return response.data;
}

// PUT /locations/:id - update a location
export async function updateLocation(id, location) {
  const response = await api.put(`/locations/${id}`, location);
  return response.data;
}

// DELETE /locations/:id - delete a location
export async function deleteLocation(id) {
  const response = await api.delete(`/locations/${id}`);
  return response.data;
}

// Turns an Axios error into a short message for the user
export function getErrorMessage(error) {
  if (error.response) {
    return error.response.data?.message || `Server error (${error.response.status}). Please try again.`;
  }
  if (error.request) {
    return "Cannot reach the server. Check that the backend is running.";
  }
  return error.message || "Something went wrong.";
}
