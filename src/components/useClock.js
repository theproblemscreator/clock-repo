import React, { useEffect, useState } from 'react';

const useClock = ()=>{

const [time,setTime] = useState(new Date());

useEffect(()=>{

    const timer = setInterval(()=>{
        setTime(new Date());
    },1000);


    ()=> clearInterval(timer);
}
,[]);   

return time;
}
export default useClock;