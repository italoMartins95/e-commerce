import { IoMdClose } from "react-icons/io";
import { BiSolidError } from "react-icons/bi";
import { IoMdCloseCircle } from "react-icons/io";
import { FaRegCheckCircle } from "react-icons/fa";

import { useMessageState } from "../../stores/message/useSnackBarStore";

import { TMessage } from "./types";
import "./Message.scss";

export const Message = (props: TMessage) => {
  const messages = useMessageState();

  return (
    <span className={`message ${props.typeMessage}`}>
      <div className="contentMessage">
        {props.icon ? (
          props.typeMessage === "success" ? (
            <FaRegCheckCircle className="icon" />
          ) : props.typeMessage === "error" ? (
            <IoMdCloseCircle className="icon" />
          ) : (
            <BiSolidError className="icon" />
          )
        ) : null}
        {props.message}
      </div>
      <IoMdClose
        className="close"
        onClick={() => messages.hiddenMessage(props.id)}
      />
      <span className="loading"></span>
    </span>
  );
};
