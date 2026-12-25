import { useEffect, useState } from "react";

export const useData = (endpoint, deps = [])=>{
    const [data, setData] = useState(null) 
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    useEffect(()=>{ 
        
        let cancelled = false
        async function fetchData(){
            setIsLoading(true)
            setError(null)
            try{
                const response = await fetch(`/api/${endpoint}`)
                const body = await response.json()
        
                if(!cancelled && body){
                    setData(body)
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