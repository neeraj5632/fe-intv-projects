import React, { useEffect, useState } from "react";

const CountriesList = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://xcountries-backend.labs.crio.do/all"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    fetchCountries();
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: "20px",
        justifyItems: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      {countries.map((country) => (
        <div key={country.alpha3Code} style={{ textAlign: "center" }}>
          <img src={country.flag} alt={`Flag of ${country.name}`} width="80" />
          <p>{country.name}</p>
        </div>
      ))}
    </div>
  );
};

export default CountriesList;
