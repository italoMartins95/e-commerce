import { useEffect, useRef, useState } from "react";
import ReactToPrint from "react-to-print";
import moment from "moment";

import { numberToCurrency } from "../../utils/formatCurrency";
import { setBodyOverflow } from "../../utils/removeScroll";

import { IoPrintOutline } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { LiaTelegram } from "react-icons/lia";
import { FiSave } from "react-icons/fi";

import { handlePageStyle, TProposalModal } from "./types";
import { TSalesList } from "../../models/sales";
import "./ProposalModal.scss";

export const ProposalModal = (props: TProposalModal) => {
  const [proposal, setProposal] = useState<TSalesList>(props.sale);
  const componentRef = useRef<ReactToPrint>(null);

  const setValidate = (dateString: string) => {
    const date = moment(dateString, "DD/MM/YYYY");
    date.add(30, "days");

    return date.format("DD/MM/YYYY");
  };

  useEffect(() => {
    setBodyOverflow(true);

    return () => {
      setBodyOverflow(false);
    };
  }, []);

  return (
    <aside className="proposal-modal">
      <div className="content-modal">
        <div className="proposal" ref={componentRef}>
          <div className="actions">
            <IoMdClose className="close" onClick={() => props.close()} />
            <ReactToPrint
              trigger={() => <IoPrintOutline className="print" />}
              content={() => componentRef.current}
              pageStyle={handlePageStyle}
            />
            <LiaTelegram />
            <FiSave />
          </div>
          <div className="header-proporsal">
            <div className="identification">
              <span>Proposta</span>
              <span>n° {proposal.id.toString().padStart(4, "0")}</span>
            </div>
          </div>
          <p>
            Através do presente documento apresentamos o orçamento dos itens
            listados abaixo, nos colocando a disposição para eventuais
            esclarecimentos
          </p>
          <div className="sub-header-proposal">
            <div className="client">
              <div className="field">
                <span className="title">Cliente: </span>
                <span>{proposal.customer.name}</span>
              </div>
              <div className="field">
                <span className="title">Contato: </span>
                <span>{proposal.customer.telephone}</span>
              </div>
            </div>
            <div className="date">
              <div className="field">
                <span className="title">Emissão: </span>
                <span>{proposal.date}</span>
              </div>
              <div className="field">
                <span className="title">Validade: </span>
                <span>{setValidate(proposal.date)}</span>
              </div>
            </div>
          </div>
          <div className="body-proposal">
            <table>
              <thead>
                <th>item</th>
                <th>produto</th>
                <th>descrição</th>
                <th>preço</th>
                <th>qtd.</th>
                <th>subtotal</th>
              </thead>
              <tbody>
                {proposal.itens.map((item, index) => (
                  <tr key={index}>
                    <td className="center">{index + 1}</td>
                    <td>
                      <div className="image-product">
                        <div className="image-product-content">
                          <img src={item.product.media} />
                        </div>
                      </div>
                    </td>
                    <td className="description">{item.product.description}</td>
                    <td className="center">{numberToCurrency(item.price)}</td>
                    <td className="center">{item.quantity}</td>
                    <td className="center">
                      {numberToCurrency(item.quantity * item.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <hr />
            <div className="totalAmount">Total: {proposal.totalAmount}</div>
          </div>

          <div className="footer-proposal">
            <div className="field peyment">
              <span className="title">Formas de pagamento: </span>
              <span>dinheiro / cartão de crédito / cartão de débito / pix</span>
            </div>
            <p>Atenciosamente,</p>
            <p>Italo Martins</p>
            <div className="field">
              <span>Telefone: </span>
              <span>(81) 9.9541-3050</span>
            </div>
            <div className="field">
              <span>Email: </span>
              <span>italomartinssk88@gmail.com</span>
            </div>
            <hr />
            <div className="address">
              <span>
                Rua Grande Oriente, n° 284 - Vila da Inabi - Camaragibe - PE
              </span>
              <span>www.empresa.com.br</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
