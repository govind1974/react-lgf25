import { useState } from "react";
var timerID ;

let Quiz = ()=>{
   let [display, setDisplay] = useState(false);
   let [ques, setQues] = useState('');
   let [res, setRes] = useState('');
   let [timerValue, setTimerValue ] = useState(45);

   let changeDisplayState = ()=>{
   
    setDisplay(true);
     startTimer();
   }

   let handleQues = (event)=>{
       setQues(event.target.value);
   }

   let finishQuiz = ()=>{
     if(ques == '@PathVariable')
        setRes("Passed");
    else
        setRes("Failed");
   
    setTimeout(()=>{
        setRes('');
    }, 5000);

    setDisplay(false);
    stopTimer();
    setTimerValue(45);
   }
   
   let startTimer = ()=>{
      timerID = setInterval(()=>{
       if(timerValue > 0)
         setTimerValue(--timerValue);
       else if(timerValue == 0) stopTimer();             
      }, 1000);
   }
   
   let stopTimer = ()=>{
      clearInterval(timerID)
   }
   
   
    return(
        <section className="col-sm-10 col-md-3 bg-warning p-2 m-1 section-ht">
           <div className="bg-dark text-white"><h3>Spring Boot Quiz</h3></div>
           {!display ? 
           <div>
               <input type="button" value="Start" onClick={changeDisplayState}/>
               {res && res.length > 0 ? 
                   <div className={res && res == 'Passed'? "alert alert-success": "alert alert-danger"}>
                     {res}
                   </div>
                   :<></>
               } 
            </div>
            
           :
           <div>
              <div>{timerValue}</div>
               
              <div align="left" className="p-2">Which annotation is used to bind the value from path to method argument</div>
              <div className="p-2"><input type="text" onChange={handleQues}/></div>
              <div className="p-2" >
                <input type="button" disabled={timerValue == 0? true: false} value="finish" onClick={finishQuiz}/>
              </div>
           </div>
          }
        </section>
    );
};

export default Quiz;