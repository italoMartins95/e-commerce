export type TProductList = {
    id: number;
    name: string;
    description: string;
    cost: number;
    media: Array<string>;
    category: {
        id: number | string,
        name: string
    };
}