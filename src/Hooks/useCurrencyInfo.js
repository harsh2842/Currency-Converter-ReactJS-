// import { useEffect, useState } from "react"
// function useCurrencyInfo(currency) {
//     const [data, setData] = useState({})
//     useEffect(() => {
//         fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2025-07-04/v1/currencies/${currency}.json`)
//             .then((res) => {
//                 res.json();
//             }).then((res) => setData(res[currency]))
//             console.log(data);
//     }, [currency])
//       return data 
// }
// export default useCurrencyInfo;
import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2025-07-04/v1/currencies/${currency}.json`)
      .then((res) => res.json()) // ✅ return the parsed JSON
      .then((res) => setData(res[currency])) // ✅ extract the inner currency object
      .catch((err) => console.error("Error fetching currency data:", err));
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
