import { Component } from "react";
import "./index.css";
class Counter extends Component{

    state={count:0}

    incrementBtn=()=>{
        this.setState({count:this.state.count+1})
    }
    decrementBtn=()=>{
        this.setState({count:this.state.count-1})
        
    }
    resetBtn=()=>{
        this.setState({count:0})

    }

    render(){

        return(
            <>
            <div className="mainCard">
                <div className="card">
                    <h1>Counter</h1>
                <h1>{this.state.count}</h1>
                </div>

                <div>
                    <button onClick={this.incrementBtn}>Increment</button>
                    <button onClick={this.resetBtn}>Reset</button>
                    <button onClick={this.decrementBtn}>Decrement</button>
                </div>
            </div>
            

            </>
        )
    }
}
export default Counter