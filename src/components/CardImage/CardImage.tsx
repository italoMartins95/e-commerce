import { MdDelete } from "react-icons/md";

import { TCardImage } from "./types";
import "./CardImage.scss";

export const CardImage = (props: TCardImage) => {
  return (
    <aside className="cardImage">
      <img src={props.url} />
      <span className="icon" onClick={() => props.deleteImage(props.url)}>
        <MdDelete />
      </span>
    </aside>
  );
};
