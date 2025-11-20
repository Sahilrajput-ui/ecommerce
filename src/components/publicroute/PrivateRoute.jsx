import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const loggedUser = localStorage.getItem("loggedUser");
  console.log(loggedUser, "loggeduser");
  return <div>{loggedUser ? <Outlet /> : <Navigate to="/sign" />} </div>;
};

export default PrivateRoute;
