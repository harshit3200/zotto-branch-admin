import axios from "axios";
import { useCallback } from "react";

function useFetch() {
  const fetchData = useCallback(async ({ method, url, data, params }) => {
    try {
      // Correct token key retrieval
      const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MTMwNjU4YTdiMTlmMmEwZTFkYWExYSIsImlhdCI6MTc0NzI5MjI4NCwiZXhwIjoxNzc4ODQ5ODg0fQ.RPkSOkmztqa54N2xRstZA7uixqQQ5n1azLFVca5Fbuw";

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