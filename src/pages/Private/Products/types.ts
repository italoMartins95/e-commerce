import { TProductList } from "../../../models/product";

export const columns: Array<TColumnDefinition> = [
    {
      accessorKey: 'name',
      header: 'Nome',
    }, 
    {
      accessorKey: 'description',
      header: 'Descrição',
    },
    {
      accessorKey: 'category.name',
      header: 'Categoria',
    },
    {
      accessorKey: 'cost',
      header: 'Valor',
      enableSorting: false
    }
  ];

type TColumnDefinition = {
  enableSorting?: boolean;
  accessorKey: string;
  header: string;
}

export type TListProductsResponse = {
  count: number;
  content: Array<TProductList>
}

export type TListProductsParams = {
  take: number;
  skip: number;
  search?: string;
  order?: string;
  typeOrder?: 'asc' | 'desc';
}