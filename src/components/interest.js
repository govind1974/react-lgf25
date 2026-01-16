import { useState } from "react";

var InterestCalc = ()=>{
    let [amt, setAmt] = useState(0);
    let [rate, setRate] = useState(0);
    let [years, setYears] = useState(0);
    let [res, setRes]= useState(0);

    let handleAmt =(event)=>{
        setAmt(event.target.value);
    }
    
     let handleRate =(event)=>{
        setRate(event.target.value);
    } 

    let handleYears =(event)=>{
        setYears(event.target.value);
    } 

    let calcSimple = ()=>{
        setRes(amt * years * rate /100);
    }

    let calcCompound = ()=>{
       setRes(amt * Math.pow((1+rate/100), years) - amt);
    }
    return(
        <section className="col-sm-10 bg-info col-md-3 p-2 m-1 section-ht">
            <div className="bg-dark text-white"><h3>Interest Calculation</h3></div>
            <table className="table">
                <tr><td>Amount</td><td><input type="number" onChange={handleAmt}/></td></tr>
                <tr><td>Rate</td><td><input type="number" onChange={handleRate}/></td></tr>
                <tr><td>Years</td><td><input type="number" onChange={handleYears}/></td></tr>
                <tr><td>Interest</td><td>{res.toFixed(2)}</td></tr>
                <tr><td><input type="button" value="Calc Simple" onClick={calcSimple}/></td>
                     <td><input type="button" value="Calc Compound" onClick={calcCompound}/></td>
                </tr>
            </table>
        </section>
    );
};

export default InterestCalc;