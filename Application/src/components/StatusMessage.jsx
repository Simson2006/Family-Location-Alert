import { AlertCircle, CheckCircle2 } from "lucide-react";

// Shows a success or error message. Renders nothing when message is empty.
export default function StatusMessage({ type, message }) {
  if (!message) return null;

  const isSuccess = type === "success";
  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <div className={`alert ${isSuccess ? "alert-success" : "alert-error"}`} role="alert">
      <Icon size={18} />
      <span>{message}</span>
    </div>
  );
}
