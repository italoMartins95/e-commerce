import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { Input } from "../../components/Input/Input";
import { Button } from "../../components/Button/Button";
import imageClientArea from "../../images/client-area-image.svg";

import { useUserState } from "../../stores/user/useUserStore";

import { AiOutlineMail } from "react-icons/ai";
import { LuKeyRound } from "react-icons/lu";

import { signIn } from "../../services/User/userService";
import { login } from "../../auth/auth";

import { TLogin } from "./types";
import "./Login.scss";

export const Login = () => {
  const user = useUserState();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TLogin>();

  const onSubmit = async (data: TLogin) => {
    const response = await signIn(data);

    user.setUser(response.data.content.user);
    login(response.data.content.access_token);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (user.user) {
      navigate("/panel/data-user");
    }
  }, [user.user]);

  return (
    <main className="login">
      <section className="welcome">
        <h2>Já é cliente nosso?</h2>
        <p>
          Faça login com seu email e cpf para vizualizar
          <br />
          suas compras, garantia dos seus produtos e mais
        </p>
        <img src={imageClientArea} />
      </section>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>Login</h2>
        <Input
          type="text"
          placeholder="Email"
          {...register("email", { required: "Email é obrigatório" })}
        >
          <AiOutlineMail />
        </Input>
        {errors.email && (
          <span className="dataInvalid">{errors.email.message}</span>
        )}
        <Input
          type="password"
          placeholder="Cpf"
          {...register("cpf", { required: "Cpf é obrigatório" })}
        >
          <LuKeyRound />
        </Input>
        {errors.cpf && (
          <span className="dataInvalid">{errors.cpf.message}</span>
        )}
        <Button variant="primary" text="Entrar" type="submit" />
      </form>
      <img className="lastIamge" src={imageClientArea} />
    </main>
  );
};
