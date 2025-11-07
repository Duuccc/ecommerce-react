import { useState } from "react";
import { Chatbot } from 'supersimpledev'

export function ChatInput(props){
    const [inputText, setInputText] = useState('');
    const {chatMessages, setChatMessages} = props;
    
    function saveInputText(event){
        setInputText(event.target.value)
    }
    
    function sendMessage(){
        const newChatMessage = 
        [   
            ...chatMessages,
            {
                message: inputText,    
                sender: "user",
                id: crypto.randomUUID()
            } 
        ];

        setChatMessages(newChatMessage);

        const response = Chatbot.getResponse(inputText);
        console.log(response);
        
        setChatMessages([   
            ...newChatMessage,
            {
                message: response,    
                sender: "robot",
                id: crypto.randomUUID()
            } 
        ]);

        setInputText('');
    }

    return (
        <>
            <input 
                type="text" 
                name="" 
                id="" 
                placeholder="Send a message to Chatbot"
                onChange={saveInputText}
                value={inputText}
            />
            <button onClick={sendMessage} className="send-button">Send</button>
        </> 
    );
}