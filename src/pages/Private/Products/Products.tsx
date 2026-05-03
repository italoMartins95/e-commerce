import { useEffect, useState } from "react";

import {
  createProduct,
  deleteProduct,
  findCategorys,
  findProducts,
  updateProduct,
} from "../../../services/Product/productService";

import { PaginateTable } from "../../../components/Table/Table";
import { ProductModal } from "../../../components/ProductModal/ProductModal";
import { Button } from "../../../components/Button/Button";
import { MessageModal } from "../../../components/MessageModal/MessageModal";

import { TProductList } from "../../../models/product";
import { TCategory } from "../../../models/categorys";
import { columns, TListProductsParams } from "./types";
import "./Products.scss";

export const Products = () => {
  const [openNewProduct, setOpenNewProduct] = useState<boolean>(false);
  const [openEditProduct, setOpenEditProduct] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [productManipulationId, setProductManipulationId] = useState<number>(0);
  const [editingProduct, setEditingProduct] = useState<TProductList>();
  const [categorys, setCategorys] = useState<Array<TCategory>>([]);

  const fetchProducts = async (params: TListProductsParams): Promise<any> => {
    return (await findProducts(params)).data;
  };

  const fetchCategorys = async () => {
    const categorys = (await findCategorys()).data.content;

    setCategorys(categorys);
  };

  const handleCreate = async (data: TProductList) => {
    await createProduct(data);

    setRefresh(!refresh);
    setOpenNewProduct(false);
  };

  const handleUpdate = (data: TProductList) => {
    setEditingProduct(data);
    setOpenEditProduct(true);
  };

  const completeUpdate = async (data: TProductList) => {
    await updateProduct(data);

    setRefresh(!refresh);
    setOpenEditProduct(false);
  };

  const handleDelete = (data: TProductList) => {
    setProductManipulationId(data.id);
    setOpenModalDelete(true);
  };

  const completeDelete = async () => {
    await deleteProduct(productManipulationId);

    setRefresh(!refresh);
    setOpenModalDelete(false);
  };

  useEffect(() => {
    fetchCategorys();
  }, []);

  return (
    <section className="products-adm">
      <Button
        text="Cadastrar"
        variant="primary"
        onClick={() => setOpenNewProduct(true)}
      />
      <PaginateTable
        columns={columns}
        refresh={refresh}
        handleChangeTable={fetchProducts}
        handleUpdateRegister={handleUpdate}
        handleDeleteRegister={handleDelete}
      />
      {openNewProduct && (
        <ProductModal
          mode="creating"
          categorys={categorys}
          closeModal={() => setOpenNewProduct(false)}
          returnProductData={handleCreate}
        />
      )}
      {openEditProduct && (
        <ProductModal
          mode="editing"
          categorys={categorys}
          closeModal={() => setOpenEditProduct(false)}
          productEditing={editingProduct}
          returnProductData={completeUpdate}
        />
      )}
      {openModalDelete && (
        <MessageModal
          message="Você está prestes a excluir o produto, deseja continuar?"
          variant="dange"
          closeModal={() => setOpenModalDelete(!openModalDelete)}
          confirm={() => completeDelete()}
        />
      )}
    </section>
  );
};
