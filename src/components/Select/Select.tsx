import { forwardRef } from "react";
import Select from "react-select";

import { TSelect } from "./types";
import "./Select.scss";

export const SelectInput = forwardRef<HTMLSelectElement, TSelect>(
  (
    { placeholder, options, selectedValue, children, onChange, ...rest },
    ref
  ) => {
    return (
      <div className="select">
        {children && children}
        <Select
          ref={ref}
          value={selectedValue}
          options={options}
          placeholder={placeholder}
          onChange={onChange}
          styles={{
            container: () => ({
              width: "100%",
              position: "relative"
            }),
            control: (baseStyles) => ({
              ...baseStyles,
              borderRadius: "12px",
              height: "52px",
              border: 'none',
              boxShadow: 'none',
            }),
          }}
          {...rest}
        />
      </div>
    );
  }
);
