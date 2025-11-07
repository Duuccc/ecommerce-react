export function ChatMessage(props) {
  const {message, sender} = props;

  /* if(sender == "user"){
      return (
          <div>
              {message}
              <img src= {sender + ".png"} alt="" width="50"/>
          </div>
      );
  }
  else{
      return (
          <div>
              <img src= {sender + ".png"} alt="" width="50"/>
              {message}
          </div>
      );
  } */
  
  return (
      <div>
          {sender === "robot" && 
              (
                  <img src= {sender + ".png"} alt="" width="50"/>
              )}
          {message}
          {sender === "user" && 
          (
              <img src= {sender + ".png"} alt="" width="50"/>
          )}
      </div>
  );
}