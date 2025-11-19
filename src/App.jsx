import { useEffect, useState } from "react";

function App() {
  const [state, setState] = useState("");

  useEffect(() => {
    const app = async () => {
      const res = await fetch("https://springboot-2-0wd9.onrender.com/");
      const data = await res.text();
      setState(data);
    }
    app();
  }, [])

  return (
    <>
      <center><h1>{state}</h1></center>
    </>
  )
}

export default App
