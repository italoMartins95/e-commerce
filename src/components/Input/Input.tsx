import { FormEvent, forwardRef } from "react";
import { useMasks } from "../../hooks/useMask";

import { TInput } from "./types";
import "./Input.scss";

export const Input = forwardRef<HTMLInputElement, TInput>(
  (
    { type, placeholder, children, onChange, ...rest },
    ref
  ) => {
    const useApplyMask = (event: FormEvent<HTMLInputElement>) => {
      useMasks(event);
    };

    return (
      <div className="input">
        {children && children}
        <input
          type={type}
          placeholder={placeholder}
          onChange={useApplyMask}
          ref={ref}
          {...rest}
        />
      </div>
    );
  }
);
