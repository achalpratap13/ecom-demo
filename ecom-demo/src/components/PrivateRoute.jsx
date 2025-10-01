import { Navigate } from "react-router-dom";

const TOKEN_KEY = "ecom_demo_token";
export const getToken = () => localStorage.getItem(TOKEN_KEY);

export default function PrivateRoute({ children }) {
  return getToken() ? children : <Navigate to="/login" replace />;
}
