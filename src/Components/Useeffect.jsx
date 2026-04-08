import {useEffect, useState} from "react"

export default function Useeffect(){
    const [count,setCount] = useState(0);
    
    //Run Only once(During Mount Time)
    useEffect(()=>{console.log("Called at Mount")},[/*Dependencies*/]);

    //Run When State Changed
    useEffect(()=>{console.log(count)},[count])

    return(
        <div>
            <h3>Count : {count}</h3>
            <button onClick={(count)=>setCount(count+1)}></button>
        </div>
    );
}