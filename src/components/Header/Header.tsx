import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { BsCart3 } from "react-icons/bs";
import { FiMenu } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";

import { useCartStore } from "../../stores/cartStore/useCartStore";
import { useHiddenAvatar } from "../../stores/hiddenAvatar/useHiddenAvatar";
import { useUserState } from "../../stores/user/useUserStore";
import { setBodyOverflow } from "../../utils/removeScroll";

import { Avatar } from "../Avatar/Avatar";

import "./Header.scss";

export const Header = () => {
  const navigate = useNavigate();
  const cart = useCartStore();
  const user = useUserState();
  const hidden = useHiddenAvatar();

  const [navVisible, setNavVisible] = useState<boolean>(false);
  const [isFixed, setIsFixed] = useState<boolean>(false);
  const [isScrollingUp, setIsScrollingUp] = useState<boolean>(true);
  const [itensInCart, setItensInCart] = useState<number>(0);

  const goToAbout = async (): Promise<void> => {
    await navigate("/#about");

    setNavVisible(false);
  };

  const countItensInCart = () => {
    let countItens: number = 0;

    cart.itens.forEach((item) => {
      countItens += item.qtd;
    });

    setItensInCart(countItens);
  };

  useEffect(() => {
    let lastScrollTop = 0;

    const handleScroll = () => {
      const currentScrollTop =
        window.pageYOffset || document.documentElement.scrollTop;

      // Verifica se o usuário está no topo da página
      if (currentScrollTop === 0) {
        setIsFixed(false);
      } else {
        setIsFixed(true);
      }

      // Verifica se o usuário está rolando para cima
      if (currentScrollTop < lastScrollTop) {
        setIsScrollingUp(true);
      } else {
        setIsScrollingUp(false);
        hidden.setHidden();
      }

      lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop; // Para evitar valores negativos
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setBodyOverflow(navVisible);

    return () => {
      setBodyOverflow(false);
    };
  }, [navVisible]);

  useEffect(() => {
    countItensInCart();
  }, [cart.itens]);

  return (
    <>
      <header
        className={`header ${isFixed ? "fixed" : "relative"} ${
          isScrollingUp ? "visible" : "hidden"
        }`}
      >
        <div className="iconsButton hamburguer">
          {navVisible ? (
            <IoMdClose onClick={() => setNavVisible(!navVisible)} />
          ) : (
            <FiMenu onClick={() => setNavVisible(!navVisible)} />
          )}
        </div>
        <ul className={`nav ${navVisible ? "visible" : ""}`}>
          <li onClick={() => setNavVisible(false)}>
            <Link to="/">Início</Link>
          </li>
          <li onClick={goToAbout}>Sobre nós</li>
          <li onClick={() => setNavVisible(false)}>
            <Link to="/products">Produtos</Link>
          </li>
          <li className="last" onClick={() => setNavVisible(false)}>
            <Link to="/login">Área do cliente</Link>
          </li>
        </ul>
        <div className="accessIcons">
          <div className="iconsButton" onClick={() => cart.openCart()}>
            {itensInCart > 0 && (
              <span
                className={`countItens ${itensInCart > 9 && "more10itens"}`}
              >
                {itensInCart}
              </span>
            )}
            <BsCart3 />
          </div>
          {user.user && <Avatar />}
        </div>
      </header>
    </>
  );
};
