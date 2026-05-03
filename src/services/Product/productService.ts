import axiosInstance from "../axiosInterceptor";
import queryString from 'query-string';
import { AxiosResponse } from "axios";

import { TListCategoryResponse, TListProductsParams, TListProductsResponse, TSimpleResponse } from "./types";
import { TProductList } from "../../models/product";

export const findProducts = async (params: TListProductsParams): Promise<AxiosResponse<TListProductsResponse>> => {
    // Verificar e modificar o parâmetro order
    if (params.order === 'category.name') {
        params.order = 'category';
    }
    
    const queryParams = queryString.stringify(params);

    const response = axiosInstance.get(`product/list?${queryParams}`);

    return response;
}

export const findCategorys = async (): Promise<AxiosResponse<TListCategoryResponse>> => {

    const response = axiosInstance.get('product/listCategorys');

    return response;
}

export const createProduct = async (body: TProductList): Promise<AxiosResponse<TSimpleResponse>> => {
    const response = axiosInstance.post("product", body);

    return response;
}

export const updateProduct = async (body: TProductList): Promise<AxiosResponse<TSimpleResponse>> => {
    const response = axiosInstance.patch("product", body);

    return response;
}

export const deleteProduct = async (productId: number): Promise<AxiosResponse<TSimpleResponse>> => {
    const response = axiosInstance.delete(`product/${productId}`);

    return response;
}