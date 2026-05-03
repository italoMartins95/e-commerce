export type TCustomerToSection = {
    id: number;
    name: string;
    email: string;
    cpf: string;
    telephone: string;
    type: 'CLIENT' | 'GENERAL_ADMIN';
    photo?: string;
    address: TFullAddress;
}

export type TCustomerList = {
    id: number;
    name: string;
    email: string;
    cpf: string;
    telephone: string;
    address: TFullAddress;
}

export type TCustomerCreate = {
    name: string;
    email: string;
    cpf: string;
    telephone: string;
    address: TFullAddress;
}

export type TCustomerUpdate = {
    id: number;
    name: string;
    email: string;
    cpf: string;
    telephone: string;
    address: TFullAddress;
}

export type TFullAddress = {
    country: string;
    state: string;
    city: string;
    street: string;
    zip: string;
    lat: number;
    lng: number;
};