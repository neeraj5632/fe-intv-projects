import { useState } from "react";
import CountriesList from "./CountriesList";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Countries and Flags</h1>
      <CountriesList />
    </>
  );
}

export default App;
