import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { CardCategory } from "../../components/CardCategory/CardCategory";
import { Step } from "../../components/Step/Step";

import { SlHandbag } from "react-icons/sl";
import { LiaFileContractSolid } from "react-icons/lia";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { RiVerifiedBadgeLine } from "react-icons/ri";
import { FaRegUser } from "react-icons/fa";
import { PiHandshake } from "react-icons/pi";

import homeImage from "../../images/wellcome.image.png";
import aboutImage from "../../images/work.png";
import { categorys } from "../../assets/categorys";

import "./Home.scss";

export const Home = () => {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash;

    if (hash) {
      const about: HTMLDivElement = document.getElementById(
        "about"
      ) as HTMLDivElement;

      if (about) {
        about.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return (
    <main className="home">
      <section className="start">
        <img src={homeImage} />
      </section>
      <section className="about" id="about">
        <aside className="description">
          <div>
            <h1>Sobre nós</h1>
            <p>
              Usamos Tecnologia para implementar soluções de segurança e
              infraestrutura em sua empresa e no seu lar.
            </p>
            <p>
              Conte com profissionais qualificados para acompanhar você desde a
              venda, instalação, treinamento e manutenção dos seus equipamentos.
            </p>
            <p>
              Nosso objetivo é garantir a satisfação dos nossos clientes, com
              ênfase na região metropolitana de Recife.
            </p>
          </div>
        </aside>
        <aside className="image">
          <div>
            <img src={aboutImage} />
          </div>
        </aside>
      </section>
      <section className="works">
        <h1>Nossos produtos por categoria</h1>
        <article className="categorys">
          {categorys.map((category, index) => (
            <CardCategory
              image={category.image}
              name={category.name}
              navigation={category.navigation}
              key={index}
            />
          ))}
        </article>
      </section>
      <section className="steps">
        <h1>Veja como é fácil contratar os nossos serviços!</h1>
        <div className="guide"></div>
        <Step
          description="Selecione os produtos que você deseja e adicione no carrinho"
          icon={<SlHandbag />}
        />
        <Step
          description="Solicite um orçamento para os produtos que você escolheu"
          icon={<MdOutlineMarkEmailUnread />}
          reverse={true}
        />
        <Step
          description="Realize o seu cadastro com algumas informações simples como nome, email e telefone para que possamos montar a sua proposta"
          icon={<FaRegUser />}
        />
        <Step
          description="Dentro de poucos minutos você receberá uma proposta com a descrição dos produtos que você escolheu"
          icon={<LiaFileContractSolid />}
          reverse={true}
        />
        <Step
          description="Se você ficar satisfeito com a proposta, fechamos o negocio e um proficional qualificado irá até você para realizar a sua instalação completa"
          icon={<PiHandshake />}
        />
        <Step
          description="Em nossa área para os clientes, você poderá acompanhar todas as suas compras, visualizar se os seus equipamentos estão em garantia e etc."
          icon={<RiVerifiedBadgeLine />}
          reverse={true}
        />
      </section>
    </main>
  );
};
