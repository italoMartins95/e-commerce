import { TCustomerList } from "../../../models/customer";

export const columns: Array<TColumnDefinition> = [
    {
      accessorKey: 'name',
      header: 'Nome',
    }, 
    {
      accessorKey: 'cpf',
      header: 'Cpf',
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'telephone',
      header: 'Telefone',
    }
  ];

type TColumnDefinition = {
  enableSorting?: boolean;
  accessorKey: string;
  header: string;
}

export type TListUsersResponse = {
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