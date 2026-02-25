import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);
    function increment() {
        setCount(count + 9999);
    }
    function decrement() {
        setCount(count - 1);
    }

    return (
        <div>
            <h1>Count value is: {count}</h1>
            <button onClick={increment}>บวกๆๆๆ+++</button>
            <button onClick={decrement}>ลบบๆๆๆ---</button>
        </div>
    );
}