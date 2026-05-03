export type TSalesList = {
    id: number;
    date: string;
    totalAmount: string;
    discount: number;
    status: "Pendente" | "Aguardando" | "Aprovada" | "Rejeitada" | "Faturada";
    customer: {
        name: string,
        telephone: string
    };
    itens: {
        quantity: number;
        price: number;
        product: {
            description: string;
            media: string;
        }
    }[]
}