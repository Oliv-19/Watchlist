import { useEffect, useState } from "react";

export const useData = (fetcher, deps = [])=>{
    const [data, setData] = useState(null) 
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    useEffect(()=>{ 
        
        let cancelled = false
            async function fetchData(){
                setIsLoading(true)
                setError(null)
                try{
                    const response = await fetcher()
                    if(!cancelled){
                        setData(response)
                    }
                }catch (err) {
                    if(!cancelled){
                        console.error('error', error.message);
                        setError(error)
                        setData(null)
                        
                    }
                } finally {
                    if(!cancelled) {
                        setIsLoading(false)
                    }
                }
            }
            fetchData()
            return () => {
                cancelled = true
            }

        }, deps)
    return [data, isLoading, error]
}