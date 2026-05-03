import { TCustomerList, TCustomerToSection } from "../../models/customer";

export type TLogin = {
    email: string;
    cpf: number;
}

export type TAuthResponse = {
    message: string;
    content: {
        access_token: string,
        user: TCustomerToSection
    }
}

export type TListUsersResponse = {
    message: string;
    count: number;
    content: Array<TCustomerList>
}

export type TListUserParams = {
    take: number;
    skip: number;
    search?: string;
    order?: string;
    typeOrder?: 'asc' | 'desc';
}

export type TSimpleResponse = {
    message: string
}