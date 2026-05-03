import { ReactNode } from "react";

export type TStep = {
    description: string;
    icon: ReactNode;
    reverse?: boolean;
};