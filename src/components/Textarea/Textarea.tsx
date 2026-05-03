
import { ChangeEvent, forwardRef, useState } from "react";

import { TTextarea } from "./types";
import "./Textarea.scss";

export const Textarea = forwardRef<HTMLTextAreaElement, TTextarea>(
  ({ placeholder, onChange, ...rest }, ref) => {

    const [textareaValue, setTextareaValue] = useState<string>('');

    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setTextareaValue(e.target.value);
      if (onChange) {
        onChange(e);
      }
    };

    return (
      <div className="textarea">
        <textarea placeholder={placeholder} onChange={handleChange} ref={ref} {...rest} />
      </div>
    );
  }
);
