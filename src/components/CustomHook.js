import { useState, useEffect } from "react";
import axios from "axios";
export default function useApidata() {
  const [apiData, setApiData] = useState([]);
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setApiData(res.data.products));
  }, []);

  return apiData;
}
