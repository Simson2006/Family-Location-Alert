
import { Link } from "react-router-dom";
import { Loader2, Pencil, Trash2 } from "lucide-react";
import "./LocationTable.css";

export default function LocationTable({ locations, onDelete, deletingId }) {
  if (locations.length === 0) {
    return <div className="card empty-state">No locations saved yet.</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="location-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {locations.map((loc) => {
            const id = loc.id;
            const isDeleting = deletingId === id;

            return (
              <tr key={id}>
                <td data-label="Name">{loc.place_name}</td>
                <td data-label="Latitude">{loc.latitude}</td>
                <td data-label="Longitude">{loc.longitude}</td>

                <td data-label="Actions">
                  <div className="actions">
                    <Link
                      to={`/locations/${id}/edit`}
                      className="btn btn-secondary btn-small"
                    >
                      <Pencil size={14} /> Edit
                    </Link>

                    <button
                      className="btn btn-danger btn-small"
                      onClick={() => onDelete(id)}
                      disabled={isDeleting}
                    >
                      {isDeleting ? (
                        <Loader2 size={14} className="spin" />
                      ) : (
                        <Trash2 size={14} />
                      )}
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
