import { useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import { useUserState } from "../../stores/user/useUserStore";
import { isAuthenticated } from "../../auth/auth";

import { TPrivateRouteProps, onlyAdminRoutes } from "./types";

const PrivateRoute = ({ Component }: TPrivateRouteProps) => {

  const location = useLocation();
  const navigate = useNavigate();

  const user = useUserState();

  if (!isAuthenticated()) {
    return <Navigate to="/" />;
  }

  const validateRouts = () => {
    const pathRout = location.pathname;

    onlyAdminRoutes.forEach((rout) => {
      if (pathRout.includes(rout)) {
        navigate("/");
        return;
      }
    });
  };

  useEffect(() => {
    if (user.user?.type != "GENERAL_ADMIN") {
      validateRouts();
    }
  }, [location.pathname]);

  return <Component />;
};

export default PrivateRoute;
