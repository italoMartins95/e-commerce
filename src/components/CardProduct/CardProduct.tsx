import { v4 as uuidv4 } from "uuid";

import { useCartStore } from "../../stores/cartStore/useCartStore";
import { useMessageState } from "../../stores/message/useSnackBarStore";

import { TProduct } from "./types";
import "./CardProduct.scss";

export const CardProduct = (props: TProduct) => {
  const cart = useCartStore();
  const snackBar = useMessageState();

  const addItem = () => {
    cart.addToCart({ id: props.id, name: props.name, qtd: 1 });

    snackBar.showMessage({
      id: uuidv4(),
      message: "Produto adicionado com sucesso",
      typeMessage: "normal"
    });
  };

  return (
    <div
      className="product"
      onClick={addItem}
    >
      <img src={props.image} />
      <p>{props.name}</p>
    </div>
  );
};
