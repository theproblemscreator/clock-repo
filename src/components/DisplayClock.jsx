import React from "react";
import useClock from "./useClock";
import useDemo from "./demo";

const DisplayClock = React.memo(() => {

    const time = useClock();

    return (
        <div style={{ padding: '1rem', border: '1px solid #ddd', margin: '1rem' }}>
            <h3>⏰ Current Time</h3>
            <p>{time.toLocaleTimeString()}</p>
            <p>{time.toDateString()}</p>
        </div>
    );
}
);


    export default DisplayClock;