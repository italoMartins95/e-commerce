import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { FaChevronDown } from "react-icons/fa";

import { useUserState } from "../../stores/user/useUserStore";
import { useHiddenAvatar } from "../../stores/hiddenAvatar/useHiddenAvatar";

import "./Avatar.scss";

export const Avatar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useUserState();
  const hidden = useHiddenAvatar();

  const [openMenu, setOpenMenu] = useState<boolean>(false);

  const logout = () => {
    user.clearSession();

    if (location.pathname.includes("/panel")) {
      navigate("/");
    }
    setOpenMenu(false);
  };

  const runToDataUser = () => {
    navigate("/panel/data-user");
    setOpenMenu(false);
  };

  useEffect(() => {
    setOpenMenu(false);
  }, [location.pathname, hidden.hidden])

  return (
    <aside className="avatar">
      <div className="imageUser">
        {user.user?.photo ? (
          <img src={user.user?.photo} />
        ) : (
          <p>{user.user?.name?.charAt(0)}</p>
        )}
      </div>
      <FaChevronDown onClick={() => setOpenMenu(!openMenu)} />
      {openMenu && (
        <div className="avatarMenu">
          <p onClick={runToDataUser}>Meus dados</p>
          <p onClick={logout}>Sair</p>
        </div>
      )}
    </aside>
  );
};
