import { TCategory } from "../../models/categorys";
import { TProductList } from "../../models/product";

export type TProductModal = {
    productEditing?: TProductList | null;
    categorys: Array<TCategory>;
    mode: 'creating' | 'editing'
    closeModal: () => void;
    returnProductData: (user: TProductList) => void
}