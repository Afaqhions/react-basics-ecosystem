import React, { use } from "react";
import { useState } from "react";

function Counter(params) {
    const [count, setCount] = useState(0);
    return(
        <>
            <div>{count}</div><br /><br />
            <button onClick={(e)=>{setCount(count+1)}}>+</button>
            <button onClick={(e)=>{setCount(0)}}>Reset</button>
            <button onClick={(e)=>{setCount(count-1)}}>-</button>
        </>
    )
}

export default Counter;