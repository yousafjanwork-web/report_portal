import { useState, useEffect } from "react";

// today and 10 days ago as default dates
function getToday() {
  return new Date().toISOString().split("T")[0];
}
function getTenDaysAgo() {
  return new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
}

// apiFn = the API function to call (like getRevenueReport)
// It receives (startDate, endDate) and returns a promise
export function useDateRange(apiFn) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [startDate, setStartDate] = useState(getTenDaysAgo());
  const [endDate, setEndDate] = useState(getToday());

  async function fetchData() {
    setLoading(true);
    setError("");
    try {
      // apiFn is whatever API function we pass in
      // .data gets the actual array from axios response
      // axios wraps response in { data: [...], status: 200, ... }
      const res = await apiFn(startDate, endDate);
      setData(res.data);
    } catch (err) {
      setError("Failed to load data. " + (err.message || ""));
    } finally {
      setLoading(false);
    }
  }

  // Fetch automatically when component loads
  useEffect(() => {
    fetchData();
  }, []);

  // Return everything the component needs
  return {
    data,
    loading,
    error,
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    fetchData,
  };
}
