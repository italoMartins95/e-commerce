export type TMessageModalProps = {
    message: string;
    variant: 'important' | 'dange' | 'complete' | 'information',
    closeModal: () => void;
    confirm?: () => void
}