import axiosInstance from "../axiosInterceptor";
import queryString from 'query-string';
import { AxiosResponse } from "axios";
import { 
    TAuthResponse, 
    TListUserParams, 
    TLogin, 
    TListUsersResponse, 
    TSimpleResponse
} from "./types";
import { TCustomerCreate, TCustomerUpdate } from "../../models/customer";

export const createUser = async (body: TCustomerCreate): Promise<AxiosResponse<TSimpleResponse>> => {
    const response = axiosInstance.post("user", body);

    return response;
}

export const updateUser = async (body: TCustomerUpdate): Promise<AxiosResponse<TSimpleResponse>> => {
    const response = axiosInstance.patch("user", body);

    return response;
}

export const deleteUser = async (userId: number): Promise<AxiosResponse<TSimpleResponse>> => {
    const response = axiosInstance.delete(`user/delete/${userId}`);

    return response;
}

export const findUsers = async (params: TListUserParams): Promise<AxiosResponse<TListUsersResponse>> => {
    const queryParams = queryString.stringify(params);

    const response = axiosInstance.get(`user/list?${queryParams}`);

    return response;
}

export const signIn = async (body: TLogin): Promise<AxiosResponse<TAuthResponse>> => {
    const response = axiosInstance.post("auth", body);

    return response;
}

