import { useState } from "react";

var TaxCalc = ()=>{
     let [empname,setEmpname] = useState('');
     let [income,setIncome] = useState(0);
     let [tax, setTax] = useState(0);
     
     let handleName = (event)=>{
        setEmpname(event.target.value);
     };

     let handleIncome = (event)=>{
        setIncome(event.target.value)
    }

    let calcTax = ()=>{
        let taxTmp =0;
        if(income >=1000000) taxTmp = 500000 * 0.1 + (income-1000000) * 0.15;
        else if(income >= 500000) taxTmp = (income - 500000) * 0.1;
        
        setTax(taxTmp);
    }
    return(
        <section className="col-sm-10 col-md-3 bg-secondary m-1 p-2 section-ht" >
            <div className="bg-dark text-white"><h3>Tax Calculation</h3></div>
            <div className='text-white'>Emp Name</div>
            <div><input type="text" onChange={handleName}/></div>

            <div className='text-white'>Annual Income</div>
            <div><input type="number" onChange={handleIncome}/></div>

            <div>Tax</div>
            <div className="text-white">{tax}</div>

            <div><input type="button" value="calc tax" onClick={calcTax}/></div>
        </section>
    );
};

export default TaxCalc;