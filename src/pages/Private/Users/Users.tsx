import { useState } from "react";

import {
  createUser,
  deleteUser,
  findUsers,
  updateUser,
} from "../../../services/User/userService";

import { Button } from "../../../components/Button/Button";
import { PaginateTable } from "../../../components/Table/Table";
import { CustomerModal } from "../../../components/CustomerModal/CustomerModal";
import { MessageModal } from "../../../components/MessageModal/MessageModal";

import {
  TCustomerCreate,
  TCustomerList,
  TCustomerUpdate,
} from "../../../models/customer";
import { columns, TListUserParams } from "./types";
import "./Users.scss";

export const Users = () => {
  const [openNewUser, setOpenNewUser] = useState<boolean>(false);
  const [openEditUser, setOpenEditUser] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [userManipulationId, setUserManipulationId] = useState<number>(0);
  const [editingUser, setEditingUser] = useState<TCustomerList>();

  const fetchUsers = async (params: TListUserParams): Promise<any> => {
    return (await findUsers(params)).data;
  };

  const handleCreate = async (data: TCustomerCreate) => {
    await createUser(data);

    setRefresh(!refresh);
    setOpenNewUser(false);
  };

  const handleUpdate = (data: TCustomerUpdate) => {
    setEditingUser(data);
    setOpenEditUser(true);
  };

  const completeUpdate = async (data: TCustomerUpdate) => {
    await updateUser(data);

    setRefresh(!refresh);
    setOpenEditUser(false);
  };

  const handleDelete = (data: TCustomerUpdate) => {
    setUserManipulationId(data.id);
    setOpenModalDelete(true);
  };

  const completeDelete = async () => {
    await deleteUser(userManipulationId);

    setRefresh(!refresh);
    setOpenModalDelete(false);
  };

  return (
    <section className="users">
      <Button
        text="Cadastrar"
        variant="primary"
        onClick={() => setOpenNewUser(true)}
      />
      <PaginateTable
        columns={columns}
        refresh={refresh}
        handleChangeTable={fetchUsers}
        handleUpdateRegister={handleUpdate}
        handleDeleteRegister={handleDelete}
      />
      {openNewUser && (
        <CustomerModal
          closeModal={() => setOpenNewUser(false)}
          returnUserData={handleCreate}
          mode="creating"
        />
      )}
      {openEditUser && (
        <CustomerModal
          closeModal={() => setOpenEditUser(false)}
          userEditing={editingUser}
          returnUserData={completeUpdate}
          mode="editing"
        />
      )}
      {openModalDelete && (
        <MessageModal
          message="Você está prestes a excluir o usuário, deseja continuar?"
          variant="dange"
          closeModal={() => setOpenModalDelete(!openModalDelete)}
          confirm={() => completeDelete()}
        />
      )}
    </section>
  );
};
