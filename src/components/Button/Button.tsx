import { TButtonProps } from "./types";
import { forwardRef } from "react";

import "./Button.scss";

export const Button = forwardRef<HTMLButtonElement, TButtonProps>(
  ({ text, variant, children, ...rest }, ref) => {
    return (
      <button
        className={`${variant} ${children && "withChildren"}`}
        ref={ref}
        {...rest}
      >
        {text}
        {children && children}
      </button>
    );
  }
);
