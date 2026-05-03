import { CgMathMinus } from "react-icons/cg";
import { CgMathPlus } from "react-icons/cg";
import { FaRegTrashAlt } from "react-icons/fa";

import { useCartStore } from "../../stores/cartStore/useCartStore";
import { imagesToProducts } from "../../assets/productImages";

import { TItem } from "./types";
import './CardItem.scss';

export const CartItem = (props: TItem) => {
  const cart = useCartStore();

  return (
    <div className="cardItem">
      <div className="details">
        <div className="imageItem">
          <img src={imagesToProducts[props.id]}/>
        </div>
        <p>{props.name}</p>
      </div>
      <div className="manipule">
        <span
          className="control"
          onClick={() => cart.decrementItemFromCart(props.id)}
        >
          <CgMathMinus />
        </span>
        <div className="qtd">
          {cart.itens.find((item) => item.id === props.id)?.qtd}
        </div>
        <span
          className="control"
          onClick={() => cart.incrementItemToCart(props.id)}    
        >
          <CgMathPlus />
        </span>
      </div>
      <FaRegTrashAlt
        className="trash"
        onClick={() => cart.removeFromCart(props.id)}
      />
    </div>
  );
};
