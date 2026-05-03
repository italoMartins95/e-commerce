import axiosInstance from "../axiosInterceptor";
import { AxiosResponse } from "axios";
import queryString from "query-string";
import { 
    TSale, 
    TFirstSale, 
    TFirstSaleResponse, 
    TSimpleResponse, 
    TListSalesParams,
    TListSalesResponse
} from "./types";

export const createFirstSale = async (body: TFirstSale): Promise<AxiosResponse<TFirstSaleResponse>> => {
    const response = axiosInstance.post("sale/firstSale", body);

    return response;
}

export const createSale = async (body: TSale): Promise<AxiosResponse<TSimpleResponse>> => {
    const response = axiosInstance.post("sale", body);

    return response;
}

export const findSales = async (params: TListSalesParams): Promise<AxiosResponse<TListSalesResponse>> => {
    // Verificar e modificar o parâmetro order
    if (params.order === 'customer.name') {
        params.order = 'customer';
    }

    const queryParams = queryString.stringify(params);

    const response = axiosInstance.get(`sale/list?${queryParams}`);

    return response;
}

export const deleteSale = async (saleId: number): Promise<AxiosResponse<TSimpleResponse>> => {
    const response = axiosInstance.delete(`sale/${saleId}`);

    return response;
}