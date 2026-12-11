import { useEffect, useState } from "react";

// Hook for post requests
export default function usePost<T>(url: string) : {
    data: T | null,                  // The data from the server
    error: string | null,     // Error message
    loading: boolean,         // True while the request is running
    postData: (req: T) => Promise<T | null>  // Send the post request
} {

    // State for data, error and loading
    const [data, setData] = useState<T>([] as T);    
    const [error, setError] = useState<string | null>(null);  
    const [loading, setLoading] = useState<boolean>(false);

    // Post again when the url changes
    useEffect(() => {
        postData(data);  // Send the post request with the data
    }, [url]);

    // Send the post request
    const postData = async (req: T) => {
        setLoading(true); 
        setError(null);
        try {
            const token = localStorage.getItem("token");  // Get the token
            const response = await fetch(url, {
                method: 'POST',  
                headers: {
                    'Content-Type': 'application/json',   
                    'Authorization': `Bearer ${token}`,   
                },
                body: JSON.stringify(req),  
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText); 
            }

            const responseData = await response.json();  // Save the data
            setData(responseData);
            return responseData;
        } catch (err: any) {
            setError(err.message || "Kunde inte hämta data.");
            throw err;
        } finally {
            setLoading(false);  
        }
    };

    // Return the data and the functions
    return {data, error, loading, postData};
}
