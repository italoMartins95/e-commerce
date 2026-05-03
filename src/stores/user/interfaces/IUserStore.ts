export interface IUser {
    id: number;
    name: string;
    email: string;
    cpf: string;
    telephone: string;
    type: 'CLIENT' | 'GENERAL_ADMIN';
    photo?: string;
    address: {
        country: string;
        state: string;
        city: string;
        street: string;
        zip: string;
        lat: number;
        lng: number;
    }
}