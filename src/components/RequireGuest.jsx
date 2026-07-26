// components/RequireGuest.jsx
import { Navigate } from "react-router-dom";

export default function RequireGuest({ children }) {
  const verified = sessionStorage.getItem("guestVerified") === "true";
  if (!verified) {
    return <Navigate to="/gate" replace />;
  }
  return children;
}