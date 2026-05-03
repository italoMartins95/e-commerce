import { MRT_RowData } from "material-react-table";
import { ReactNode } from "react";

export type TPaginatedTableProps = {
  columns: TColumnDefinition[];
  refresh: boolean;
  updateCustomIcon?: ReactNode;
  handleChangeTable: (params: TListParams) => Promise<TTableResponse>;
  handleUpdateRegister: (data: any) => void;
  handleDeleteRegister: (data: any) => void;
};

type TColumnDefinition = {
  enableSorting?: boolean;
  accessorKey: string;
  header: string;
};

type TListParams = {
  take: number;
  skip: number;
  search?: string;
  order?: string;
  typeOrder?: "asc" | "desc";
};

export type TOrde = {
  id: string;
  desc: boolean;
};

export type TTableResponse = {
  content: Promise<Array<MRT_RowData>>;
  count: number;
};
