import { ComponentProps, ReactNode } from "react";

export type TButtonProps = ComponentProps<"button"> & {
    text: string | number;
    variant: 'primary' | 'secondary' | 'disabled' | 'cancel';
    children?: ReactNode;
}