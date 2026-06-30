import React, {useState,useEffect} from "react";

const App =()=>{
    const [count,setCount] = useState(0);

    useEffect(()=>{
        document.title =`${count} new `
    },[])

    return (
        <div>
            <h3>{count} New Message</h3>
            <button onClick={()=>setCount(count+1)}>Incraese</button>
        </div>
    )
}

export default App;