import { useState } from "react";
import "../App.css";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>
    </>
  );
}

export default Home;
