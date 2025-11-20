import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const loggedUser = localStorage.getItem("loggedUser");
  return <div>{!loggedUser ? <Outlet /> : <Navigate to="/home" />}</div>;
};

export default PublicRoute;
