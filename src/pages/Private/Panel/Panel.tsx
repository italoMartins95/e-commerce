import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";

import { Menu } from "../../../components/Menu/Menu";
import { PersonalData } from "../PersonalData/PersonalData";
import { Users } from "../Users/Users";
import { Products } from "../Products/Products";
import { Sales } from "../Sales/Sales";
import PrivateRoute from "../../../components/PrivateRoute/PrivateRoute";

import "./Panel.scss";

export const Panel = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="panel">
      <div className="menuContent">
        <Menu />
      </div>
      <div className="contentPanel">
        <Routes>
          <Route
            path="/data-user"
            element={<PrivateRoute Component={PersonalData} />}
          />
          <Route
            path="/users"
            element={<PrivateRoute Component={Users} />}
          />
          <Route
            path="/products"
            element={<PrivateRoute Component={Products} />}
          />
           <Route
            path="/sales"
            element={<PrivateRoute Component={Sales} />}
          />
        </Routes>
      </div>
    </div>
  );
};
