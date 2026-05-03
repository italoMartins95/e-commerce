import { TCustomerCreate, TCustomerToSection } from "../../models/customer"
import { TSalesList } from "../../models/sales"

export type TFirstSale = {
    dataCustomer: TCustomerCreate,
    cartItens: Array<TItem>
}

export type TSale = {
    customerId: number,
    cartItens: Array<TItem>
}

export type TFirstSaleResponse = {
    message: string;
    content: {
        user: TCustomerToSection,
        access_token: string,
    }
}

export type TSimpleResponse = {
    message: string
}

export type TListSalesResponse = {
    message: string;
    count: number;
    content: Array<TSalesList>
}

export type TListSalesParams = {
    take: number;
    skip: number;
    search?: string;
    order?: string;
    typeOrder?: 'asc' | 'desc';
}

type TItem = {
    id: number;
    name: string;
    qtd: number;
}