import { IUser } from "../interfaces/IUserStore"

export type TState = {
    user: IUser | null
}

export type TAction = {
    setUser: (user: IUser) => void;
    clearSession: () => void;
}

export type TUserState = TState & TAction;