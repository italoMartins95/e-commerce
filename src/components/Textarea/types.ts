import { ComponentProps } from "react";

export type TTextarea = ComponentProps<"textarea"> & {
    placeholder: string;
    onDebouncedChange?: (value: string) => void;
}