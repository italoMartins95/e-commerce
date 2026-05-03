import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { BsQuestion } from "react-icons/bs";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

import { useUserState } from "../../stores/user/useUserStore";

import { menuDefaut, TMenu } from "./types";
import "./Menu.scss";

export const Menu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useUserState();

  const [menu, setMenu] = useState<Array<TMenu>>(menuDefaut);
  const [menuSelected, setMenuSelected] = useState<TMenu>();
  const [openMenu, setOpenMenu] = useState<boolean>(false);

  const handleSelectMenu = (menuselected: TMenu) => {
    setMenuSelected(menuselected);
    setOpenMenu(false);

    navigate(menuselected.rout);
  };

  useEffect(() => {
    if (user.user?.type != "GENERAL_ADMIN") {
      setMenu(menu.filter((item) => item.public));
    }

    const pathRout = location.pathname;

    const navToMenu = menu.find((item) => pathRout.includes(item.rout));

    if (navToMenu) {
      setMenuSelected(navToMenu);
    }
  }, []);

  return (
    <aside className="menu">
      <div className="menuSelected" onClick={() => setOpenMenu(!openMenu)}>
        {menuSelected ? menuSelected.icon : <BsQuestion />}
      </div>
      <div className="controlerMenu">
        {openMenu ? <MdOutlineKeyboardArrowLeft /> : <MdKeyboardArrowRight />}
      </div>
      {openMenu && (
        <div className="allMenu">
          {menu.map((item, index) => {
            return (
              <span key={index} onClick={() => handleSelectMenu(item)}>{item.icon}</span>
            );
          })}
        </div>
      )}
      {!openMenu &&
          <h2 className="labelMenu">{menuSelected?.label}</h2>
      }
    </aside>
  );
};
