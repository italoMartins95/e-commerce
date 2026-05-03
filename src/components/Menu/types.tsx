import { ReactNode } from "react"
import { PRIVATE_ROUTES } from "../../constants/constants";

import { FaUser } from "react-icons/fa";
import { TbBuildingStore } from "react-icons/tb";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { PiPackage } from "react-icons/pi";
import { FaUsers } from "react-icons/fa6";
import { IoTicketOutline } from "react-icons/io5";

export type TMenu = {
    icon: ReactNode,
    rout: string,
    label: string,
    public: boolean
};

export const menuDefaut: Array<TMenu> = [
    {
        icon: <TbBuildingStore />,
        rout: PRIVATE_ROUTES.SALES,
        label: 'Vendas',
        public: false
    },
    {
        icon: <FaUser />,
        rout: PRIVATE_ROUTES.DATA_USER,
        label: 'Meus dados',
        public: true
    },
    {
        icon: <HiOutlineCurrencyDollar />,
        rout: PRIVATE_ROUTES.DASHBOARD,
        label: 'Dashboard',
        public: false
    },
    {
        icon: <PiPackage />,
        rout: PRIVATE_ROUTES.PRODUCTS,
        label: 'Produtos',
        public: false
    },
    {
        icon: <FaUsers />,
        rout: PRIVATE_ROUTES.USERS,
        label: 'Usuários',
        public: false
    },
    {
        icon: <IoTicketOutline />,
        rout: PRIVATE_ROUTES.SERVICES,
        label: 'Ordens de serviço',
        public: false
    },
]