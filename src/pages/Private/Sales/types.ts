export const columns: Array<TColumnDefinition> = [
  {
    accessorKey: 'id',
    header: 'Código',
  }, 
  {
    accessorKey: 'customer.name',
    header: 'Cliente',
  },
  {
    accessorKey: 'totalAmount',
    header: 'Valor',
  },
  {
    accessorKey: 'date',
    header: 'Data',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false
  }
];

type TColumnDefinition = {
  enableSorting?: boolean;
  accessorKey: string;
  header: string;
}

export type TListSalesParams = {
  take: number;
  skip: number;
  search?: string;
  order?: string;
  typeOrder?: 'asc' | 'desc';
}