import { MdOutlineCopyright } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import { MdOutlinePushPin } from "react-icons/md";
import { DiReact } from "react-icons/di";

import adress from "../../images/address.png";
import { ADDRESS_COMPANY } from "../../constants/constants";

import "./Footer.scss";

export const Footer = () => {
  return (
    <footer className="footer">
      <aside className="content">
        <div className="logo">LOGO</div>
        <div className="contact">
          <h1>Contato</h1>
          <p>
            <FaWhatsapp />
            (81) 9.9541-3050
          </p>
          <p>
            <AiOutlineMail />
            italomartinssk88@gmail.com
          </p>
          <p>
            <MdOutlinePushPin />
            Rua grande oriente, 284 C, vila da inabi, Camaragibe/PE
          </p>
          <p>CPF: 111.402.374-46</p>
          <p className="socialMedia">
            <FaInstagram />
          </p>
        </div>
        <div className="address">
          <div>
            <a href={ADDRESS_COMPANY} target="_blank">
              <img src={adress} />
            </a>            
          </div>
        </div>
      </aside>
      <aside className="copyright">
        <MdOutlineCopyright /> Copyright - Italo Martins
        <div className="react-icon">
          <DiReact />
          <span>React</span>
        </div>
      </aside>
    </footer>
  );
};
