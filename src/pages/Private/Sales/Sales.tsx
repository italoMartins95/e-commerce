import { useState } from "react";

import { deleteSale, findSales } from "../../../services/Sale/saleService";

import { Button } from "../../../components/Button/Button";
import { MessageModal } from "../../../components/MessageModal/MessageModal";
import { PaginateTable } from "../../../components/Table/Table";
import { ProposalModal } from "../../../components/ProposalModal/ProposalModal";

import { ImFilePdf } from "react-icons/im";

import { TSalesList } from "../../../models/sales";
import { columns, TListSalesParams } from "./types";
import "./Sales.scss";

export const Sales = () => {
  const [openSale, setOpenSale] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);
  const [notPermitionDelete, setNotPermitionDelete] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [saleManipulationId, setSaleManipulationId] = useState<number>(0);
  const [viewSale, setViewSale] = useState<TSalesList>();

  const fetchSales = async (params: TListSalesParams): Promise<any> => {
    return (await findSales(params)).data;
  };

  const handleUpdate = (data: TSalesList) => {
    setViewSale(data);
    setOpenSale(true);
  };

  const handleDelete = (data: TSalesList) => {
    if (data.status === "Faturada") {
      setNotPermitionDelete(true);
    } else {
      setSaleManipulationId(data.id);
      setOpenModalDelete(true);
    }
  };

  const completeDelete = async () => {
    await deleteSale(saleManipulationId);

    setRefresh(!refresh);
    setOpenModalDelete(false);
  };

  return (
    <section className="sales">
      <Button
        text="Cadastrar"
        variant="primary"
        onClick={() => console.log("NewSale")}
      />
      <PaginateTable
        columns={columns}
        refresh={refresh}
        updateCustomIcon={<ImFilePdf />}
        handleChangeTable={fetchSales}
        handleUpdateRegister={handleUpdate}
        handleDeleteRegister={handleDelete}
      />
      {openSale && viewSale && (
        <ProposalModal sale={viewSale} close={() => setOpenSale(false)} />
      )}
      {openModalDelete && (
        <MessageModal
          message="Você está prestes a excluir esta venda, deseja continuar?"
          variant="dange"
          closeModal={() => setOpenModalDelete(!openModalDelete)}
          confirm={() => completeDelete()}
        />
      )}
      {notPermitionDelete && (
        <MessageModal
          message="Não é possivel excluir esta venda pois ela já foi faturada!"
          variant="information"
          closeModal={() => setNotPermitionDelete(false)}
        />
      )}
    </section>
  );
};
