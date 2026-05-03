import { TCategory } from "../../models/categorys";
import { TProductList } from "../../models/product";

export type TListProductsParams = {
    take: number;
    skip: number;
    search?: string;
    order?: string;
    typeOrder?: 'asc' | 'desc';
  }

  
export type TListProductsResponse = {
    message: string;
    count: number;
    content: Array<TProductList>
}

export type TListCategoryResponse = {
  message: string;
  content: Array<TCategory>
}

export type TSimpleResponse = {
  message: string
}