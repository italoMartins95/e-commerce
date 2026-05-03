export type TMessage = {
    id: string,
    typeMessage: 'success' | 'error' | 'important' | 'normal',
    icon?: boolean,
    message: string,    
}