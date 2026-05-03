import { Message } from "../Message/Message";

import { useMessageState } from "../../stores/message/useSnackBarStore"

import './SnackBar.scss';

export const SnackBar = () => {

    const messages = useMessageState();

    return(
        <main className="snackbar">
            {
                messages.messages.map(message => 
                    <Message 
                        key={message.id}
                        id={message.id}
                        message={message.message}
                        typeMessage={message.typeMessage}
                        icon={message.icon}
                    />
                )
            }
        </main>
    )
}