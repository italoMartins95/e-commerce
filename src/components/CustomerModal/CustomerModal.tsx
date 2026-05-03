import { useForm } from "react-hook-form";
import { useEffect } from "react";

import { Input } from "../Input/Input";
import { Button } from "../Button/Button";

import { LiaUserCircle } from "react-icons/lia";
import { AiOutlineMail } from "react-icons/ai";
import { TbNumber123 } from "react-icons/tb";
import { BsTelephone } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";
import { TfiLocationPin } from "react-icons/tfi";
import { IoIosSearch } from "react-icons/io";
import { GiModernCity } from "react-icons/gi";
import { SlMap } from "react-icons/sl";

import { setBodyOverflow } from "../../utils/removeScroll";
import { fetchAddressFromCep } from "../../utils/fetchAddress";
import { TCustomerUpdate } from "../../models/customer";

import { TCustomerModal } from "./types";
import "./CustomerModal.scss";

export const CustomerModal = (props: TCustomerModal) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isValid },
  } = useForm<TCustomerUpdate>();

  const onSubmit = async (data: TCustomerUpdate) => {
    props.returnUserData(data);
  };

  const searchAddress = async () => {
    const zipCodeSearch = getValues("address.zip");

    if (!zipCodeSearch) return;

    const address = await fetchAddressFromCep(zipCodeSearch);

    if (address) {
      setValue("address.street", address.address);
      setValue("address.city", address.city);
      setValue("address.state", address.state);
    }
  };

  useEffect(() => {
    if (props.mode === "editing" && props.userEditing) {
      reset(props.userEditing);
    }

    setBodyOverflow(true);

    return () => {
      setBodyOverflow(false);
    };
  }, []);

  return (
    <aside className="clientRegister">
      <div className="contentRegister">
        <form className="formRegister" onSubmit={handleSubmit(onSubmit)}>
          <fieldset className="row -header">
            <h1>{props.mode === "editing" ? "Cadastro" : "Novo cadastro"}</h1>
            <IoMdClose className="close" onClick={() => props.closeModal()} />
          </fieldset>
          {props.mode == "firstAccess" && (
            <fieldset className="row">
              <p>
                Preencha o formulário abaixo com os seus dados para que possamos elaborar sua proposta
              </p>
            </fieldset>
          )}
          <fieldset className="row">
            <div className="inputContent">
              <Input
                {...register("name", { required: "Nome é obrigatório" })}
                placeholder="Nome"
                children={<LiaUserCircle />}
              />
              {errors.name && (
                <span className="dataInvalid">{errors.name.message}</span>
              )}
            </div>
            <div className="inputContent">
              <Input
                {...register("email", { required: "Email é obrigatório" })}
                placeholder="Email"
                type="email"
                children={<AiOutlineMail />}
              />
              {errors.email && (
                <span className="dataInvalid">{errors.email.message}</span>
              )}
            </div>
          </fieldset>
          <fieldset className="row">
            <div className="inputContent">
              <Input
                {...register("cpf", { required: "CPF/CNPJ é obrigatório" })}
                placeholder="000.000.000-00"
                maxLength={14}
                children={<TbNumber123 />}
              />
              {errors.cpf && (
                <span className="dataInvalid">{errors.cpf.message}</span>
              )}
            </div>
            <div className="inputContent">
              <Input
                {...register("telephone", {
                  required: "Telefone é obrigatório",
                })}
                placeholder="(00) 00000-0000"
                maxLength={15}
                children={<BsTelephone />}
              />
              {errors.telephone && (
                <span className="dataInvalid">{errors.telephone.message}</span>
              )}
            </div>
          </fieldset>
          <fieldset className="row start">
            <div className="inputContent fit">
              <Input
                {...register("address.zip", {
                  required: "Cep é obrigatório",
                })}
                placeholder="00000-000"
                maxLength={9}
              />
              {errors.address?.zip && (
                <span className="dataInvalid">
                  {errors.address.zip.message}
                </span>
              )}
            </div>
            <IoIosSearch className="search-button" onClick={searchAddress} />
          </fieldset>
          <fieldset className="row">
            <div className="inputContent">
              <Input
                {...register("address.street", {
                  required: "Endereço é obrigatório",
                })}
                placeholder="Endereço"
                children={<TfiLocationPin />}
              />
              {errors.address?.street && (
                <span className="dataInvalid">
                  {errors.address.street.message}
                </span>
              )}
            </div>
          </fieldset>
          <fieldset className="row">
            <div className="inputContent">
              <Input
                {...register("address.city", {
                  required: "Cidade é obrigatório",
                })}
                placeholder="Cidade"
                children={<GiModernCity />}
              />
              {errors.address?.city && (
                <span className="dataInvalid">
                  {errors.address.city.message}
                </span>
              )}
            </div>
            <div className="inputContent">
              <Input
                {...register("address.state", {
                  required: "Estado é obrigatório",
                })}
                placeholder="Estado"
                children={<SlMap />}
              />
              {errors.address?.state && (
                <span className="dataInvalid">
                  {errors.address.state.message}
                </span>
              )}
            </div>
          </fieldset>
          <fieldset className="row buttons">
            <Button
              text="Cancelar"
              variant="secondary"
              onClick={() => props.closeModal()}
            />
            <Button
              text="Confirmar"
              variant="primary"
              type="submit"
              disabled={!isValid}
            />
          </fieldset>
        </form>
      </div>
    </aside>
  );
};
