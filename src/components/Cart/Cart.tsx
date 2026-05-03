import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";

import { Button } from "../Button/Button";
import { CartItem } from "../CartItem/CartItem";
import { CustomerModal } from "../CustomerModal/CustomerModal";

import { IoMdClose } from "react-icons/io";
import { SlHandbag } from "react-icons/sl";

import { useCartStore } from "../../stores/cartStore/useCartStore";
import { useMessageState } from "../../stores/message/useSnackBarStore";
import { useUserState } from "../../stores/user/useUserStore";
import { setBodyOverflow } from "../../utils/removeScroll";
import { createFirstSale, createSale } from "../../services/Sale/saleService";
import { login } from "../../auth/auth";

import "./Cart.scss";
import { TCustomerCreate } from "../../models/customer";

export const Cart = () => {
  const cart = useCartStore();
  const user = useUserState();
  const snackBar = useMessageState();
  const navigate = useNavigate();

  const [openNewCustomer, setOpenNewCustomer] = useState<boolean>(false);

  const nextStep = () => {
    if (user.user?.id) {
      requestQuote(user.user.id);
      return;
    }
    setOpenNewCustomer(true);
  };

  const requestQuote = async (userId: number) => {
    await createSale({
      customerId: userId,
      cartItens: cart.itens,
    });

    cart.clearCart();
    cart.closeCart();
  };

  const handleReturnUserData = async (newUser: TCustomerCreate) => {
    const response = await createFirstSale({
      dataCustomer: newUser,
      cartItens: cart.itens,
    });

    user.setUser(response.data.content.user);
    login(response.data.content.access_token);

    setOpenNewCustomer(false);
    cart.clearCart();
    cart.closeCart();

    navigate("/panel/data-user");
  };

  const clearCart = () => {
    cart.clearCart();
    cart.closeCart();
    snackBar.showMessage({
      id: uuidv4(),
      message: "Seu carrinho está vazio",
      typeMessage: "normal",
    });
  };

  useEffect(() => {
    setBodyOverflow(cart.open);

    return () => {
      setBodyOverflow(false);
    };
  }, [cart.open]);

  return (
    <aside className="cart">
      <div className="content">
        <div className="headCart">
          <h1>Itens no carrinho</h1>
          <IoMdClose onClick={() => cart.closeCart()} />
        </div>
        {cart.itens.length > 0 ? (
          <>
            <div className="bodyCart">
              {cart.itens.map((item) => {
                return <CartItem id={item.id} name={item.name} key={item.id} />;
              })}
            </div>
            <div className="footerCart">
              <Button
                text="Esvaziar carrinho"
                variant="secondary"
                onClick={clearCart}
              />
              <Button
                text="Solicitar orçamento"
                variant="primary"
                onClick={nextStep}
              />
            </div>
          </>
        ) : (
          <>
            <div className="emptyCart">
              <span>Adicione itens ao seu carrinho!</span>
              <SlHandbag />
            </div>
          </>
        )}
      </div>
      {openNewCustomer && (
        <CustomerModal
          mode="firstAccess"
          closeModal={() => setOpenNewCustomer(false)}
          returnUserData={handleReturnUserData}
        />
      )}
    </aside>
  );
};
