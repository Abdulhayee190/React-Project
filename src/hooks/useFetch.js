import { useState, useCallback, useEffect } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(true);
  const [loading, setLoading] = useState([]);
  const [error, setError] = useState(null);


  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const result = await response.json();

      setData(result);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, error, loading };
}; 

export default useFetch;