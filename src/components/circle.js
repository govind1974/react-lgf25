import React from "react";

class Circle extends React.Component{

    constructor(props){
        super(props)
        this.state= {"radius":0, "area":0.0, "perimeter": 0.0};
    }

    handleRadius = (event)=>{
          this.setState({"radius": event.target.value});
    }

    findAreaAndPerimter = ()=>{
        let rad = this.state.radius;
        let area = Math.PI * rad * rad;
        let pm = 2 * Math.PI * rad;
        this.setState({"area": area, "perimeter":pm});
    }
    render(){
        return(
            <section className="col-sm-10 col-md-3 m-1 p-2 bg-success section-ht">
                <div className="bg-dark text-white"><h3>Circle</h3></div>
               <div className="text-white">Radius</div>
               <div><input type="number" onChange={this.handleRadius}/></div>
               
               <div className="text-warning">Area</div>
               <div className="text-white">{this.state.area}</div>

               <div className="text-warning">Perimeter</div>
               <div className="text-white">{this.state.perimeter}</div>

               <div><button onClick={this.findAreaAndPerimter}>Find</button></div>
            </section>
        );
    }
}

export default Circle;