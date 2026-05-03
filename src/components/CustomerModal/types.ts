import { TCustomerUpdate } from "../../models/customer";

export type TCustomerModal = {
    userEditing?: TCustomerUpdate | null;
    mode: 'creating' | 'editing' | 'firstAccess'
    closeModal: () => void;
    returnUserData: (user: TCustomerUpdate) => void
}