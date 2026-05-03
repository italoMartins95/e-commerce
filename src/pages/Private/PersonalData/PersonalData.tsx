import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "../../../components/Button/Button";
import { Input } from "../../../components/Input/Input";

import { LiaUserCircle } from "react-icons/lia";
import { AiOutlineMail } from "react-icons/ai";
import { TbNumber123 } from "react-icons/tb";
import { BsTelephone } from "react-icons/bs";
import { TfiLocationPin } from "react-icons/tfi";
import { IoIosSearch } from "react-icons/io";
import { GiModernCity } from "react-icons/gi";
import { SlMap } from "react-icons/sl";

import { useUserState } from "../../../stores/user/useUserStore";
import { updateUser } from "../../../services/User/userService";

import { TCustomerUpdate } from "../../../models/customer";
import "./PersonalData.scss";
import { fetchAddressFromCep } from "../../../utils/fetchAddress";

export const PersonalData = () => {
  const user = useUserState();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isValid },
  } = useForm<TCustomerUpdate>();

  const onSubmit = async (data: TCustomerUpdate) => {
    await updateUser(data);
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
    if (user.user) {
      reset(user.user);
    }
  }, []);

  return (
    <section className="personalData">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="section">
          <fieldset className="row">
            <fieldset className="column">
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
                  {...register("cpf", { required: "CPF/CNPJ é obrigatório" })}
                  placeholder="000.000.000-00"
                  children={<TbNumber123 />}
                />
                {errors.cpf && (
                  <span className="dataInvalid">{errors.cpf.message}</span>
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
              <div className="inputContent">
                <Input
                  {...register("telephone", {
                    required: "Telefone é obrigatório",
                  })}
                  placeholder="(00) 00000-0000"
                  type="tel"
                  children={<BsTelephone />}
                />
                {errors.telephone && (
                  <span className="dataInvalid">
                    {errors.telephone.message}
                  </span>
                )}
              </div>
            </fieldset>
            <fieldset className="column">
              <div className="row start">
                <div className="inputContent">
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
                <IoIosSearch
                  className="search-button"
                  onClick={searchAddress}
                />
              </div>
              <div className="inputContent">
                <Input
                  {...register("address.street", {
                    required: "Endereço é obrigatório",
                  })}
                  placeholder="Endereço"
                  children={<TfiLocationPin />}
                  id="address"
                />
                {errors.address && (
                  <span className="dataInvalid">{errors.address.message}</span>
                )}
              </div>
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
          </fieldset>
          <Button
            id="saveData"
            text="Salvar alterações"
            variant="primary"
            type="submit"
            disabled={!isValid}
          />
        </div>
      </form>
    </section>
  );
};
