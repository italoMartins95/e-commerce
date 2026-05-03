import { useEffect } from "react";
import { setBodyOverflow } from "../../utils/removeScroll";

import { GrCircleInformation } from "react-icons/gr";
import { BiError } from "react-icons/bi";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { MdOutlineDangerous } from "react-icons/md";

import { Button } from "../Button/Button";

import { TMessageModalProps } from "./types";
import "./MessageModal.scss";


export const MessageModal = (props: TMessageModalProps) => {

  useEffect(() => {
    setBodyOverflow(true);

    return () => {
      setBodyOverflow(false);
    };
  }, []);

  return (
    <section className={`messageModal ${props.variant}`}>
      <div className="contentMessage">
        {props.variant === "information" ? (
          <GrCircleInformation />
        ) : props.variant === "complete" ? (
          <IoIosCheckmarkCircleOutline />
        ) : props.variant === "dange" ? (
          <MdOutlineDangerous />
        ) : (
          <BiError />
        )}
        <p>{props.message}</p>
        {!["complete","information"].includes(props.variant) && (
          <div className="buttons">
            <Button
              text="Cancelar"
              variant="secondary"
              onClick={() => props.closeModal?.()}
            />
            <Button
              text="Confirmar"
              variant="secondary"
              onClick={() => props.confirm?.()}
            />
          </div>
        )}
        {["complete","information"].includes(props.variant) && (
          <Button
            text="Ok"
            variant="secondary"
            onClick={() => props.closeModal?.()}
          />
        )}
      </div>
    </section>
  );
};
