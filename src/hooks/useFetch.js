import axios from "axios";
import { useCallback } from "react";

function useFetch() {
  const fetchData = useCallback(async ({ method, url, data, params }) => {
    try {
      // Set the token in sessionStorage for authentication");
      /* sessionStorage.setItem("authToken", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MTg2MDg5NTk0NmE5ZjE1ZDJjZTUxNyIsImlhdCI6MTc0NzM3NjU4NywiZXhwIjoxNzc4OTM0MTg3fQ.-EudhGhhDiJz2FZrpoqLSmVU5vsbG7mSN__wpgxMm-w"); */

      // Correct token key retrieval
      const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MTMwNjU4YTdiMTlmMmEwZTFkYWExYSIsImlhdCI6MTc0NzI5OTc1MSwiZXhwIjoxNzc4ODU3MzUxfQ.4DkDO5lDbBejkiwlx33JchujBMsY8GMyw_D00ipq_Yo";

      const axiosConfig = {
        method,
        url,
        ...(data && { data }),
        ...(params && { params }),
        headers: {
          Authorization: `Bearer ${token}`,
          ...(data instanceof FormData && { 'Content-Type': 'multipart/form-data' }),
        },
      };

      const result = await axios(axiosConfig);
      return result.data;
    } catch (error) {
      // Handle error appropriately
      // You can log the error or show a notification
      // eslint-disable-next-line no-console
      console.error(
        `Error fetching data from ${url}:`,
        error.message,
        error.stack
      );
      throw error; 
    }
  }, []);

  return [fetchData];
}

export default useFetch;