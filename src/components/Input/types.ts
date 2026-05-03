import { ComponentProps, ReactNode } from "react";

export type TInput = ComponentProps<"input"> & {
    placeholder: string;
    children?: ReactNode;
}