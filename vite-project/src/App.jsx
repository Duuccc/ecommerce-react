import { useState, useRef, useEffect } from 'react'
import './App.css'
import { ChatInput } from './components/chatinput.jsx'



function ChatMessages({ chatMessages}) {

  return (
      <>
          {chatMessages.map((chatMessage) => {
          return (
              <ChatMessage message={chatMessage.message} sender={chatMessage.sender} key={chatMessage.id} />
          );
          })}
      </>
  );

}

function App(){
      const [chatMessages, setChatMessages] = useState(
      [{
          message: "hello chatbot",
          sender: "user",
          id: "id1"
      },
      {
          message: "Hello! How can i help you?",
          sender: "robot",
          id: "id2"
      },
      {
          message: "can you get me today dates",
          sender: "user",
          id: "id3"
      },
      {
          message: "Today is September 27",
          sender: "robot",
          id: "id4"
      }]);
      
      /*function sendMessage(){
          setChatMessages([
          ...chatMessages,
          {
              message
          }
          ])
      }*/
      return (
          <>  
              <ChatInput 
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
              />
              <ChatMessages 
              chatMessages={chatMessages}
              />
          </>
      );
  }


export default App
