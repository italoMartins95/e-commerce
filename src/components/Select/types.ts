import { ComponentProps, ReactNode } from "react";
import { ActionMeta, SingleValue } from "react-select";

export type TSelect = ComponentProps<"select"> & {
    children?: ReactNode;
    placeholder?: string;
    options: Array<TOption>;
    selectedValue: TOption | null;
    onChange: (newValue: SingleValue<TOption> | null, actionMeta: ActionMeta<TOption>) => void;
    onDebouncedChange?: (value: string) => void;
}

export type TOption = {
    value: string | number;
    label: string;
}