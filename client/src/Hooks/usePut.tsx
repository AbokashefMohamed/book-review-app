import { useState } from "react";

// Hook for delete requests
export default function usePut<T extends { _id: string }>(url: string) : {
    data: T | null,                
    error: string | null,    
    loading: boolean,         
    updateData: ( updatedData: T, updateId: string) => Promise<void> 
} {

    // State for data, error and loading
    const [data, setData] = useState<T | null>(null);      
    const [error, setError] = useState<string | null>(null);  
    const [loading, setLoading] = useState<boolean>(false);

    // Delete an item by id
    const updateData = async (updatedData: T, updateId: string) => {
        setLoading(true); 
        
        // Check if an id is given
        const itemToUpdate = updateId;
        if (!itemToUpdate) throw new Error("Ingen ID angiven för borttagning");

        try {
            // Get the token from localStorage
            const token = localStorage.getItem("token");

            // Send the delete request to the server
            const responseData = await fetch(`${url}/${updateId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',  
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(updatedData),  
            });

            if (!responseData.ok) {
                throw new Error('Misslyckades att ta bort item..');
            }
            const data = await responseData.json();
            setData(data);
            setError(null);  // Clear the error if the delete worked

        } catch (error) {
            console.error(error); 
            setError('Misslyckades att ta bort item..');  
        } finally {
            setLoading(false); 
        }
    };

    // Return data, error, loading and the update function
    return {data, error, loading, updateData};
}