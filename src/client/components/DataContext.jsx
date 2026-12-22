import { useEffect } from "react"
import { useState } from "react"
import { createContext } from "react"
import { getUserMediaIds } from "../services/user"
import { getAllGenres } from "../services/genre"
import { useContext } from "react"
import { useAuth } from "./AuthContext"
import { useLocation } from "react-router-dom"

const DataContext = createContext(null)

export const DataProvider = ({children}) => {
    const [userMedia, setUserMedia] = useState(null)
    
    const [genres, setGenres] = useState(null)
    const [countries, setCountries] = useState(null)
    const {user} = useAuth()
    const location = useLocation()
    const fetchUserMedia = async() => {    
        const media= await getUserMediaIds()
        setUserMedia(media)
    }
    useEffect(()=> {
        if(user){
            if(location.pathname !== '/profile'){
                fetchUserMedia()
                
            }
            const getGenres = async() => {
                const genresLS = JSON.parse(localStorage.getItem('genres'))
                if(genresLS){
                    setGenres(genresLS) 
                    
                }else{
                    const genresObj = await getAllGenres()
                    const genresName = genresObj.map((g) => g.name)
                    localStorage.setItem('genres', JSON.stringify(genresName))
                    setGenres(genresName)  
                }
                
            }
            getGenres()
            setCountries([
                {code: 'US', name: 'United States'},
                {code: 'JP', name: 'Japan'},
                {code: 'CN', name: 'China'},
                {code: 'KR', name: 'South Korea'},
                {code: 'GB', name: 'United Kingdom'},
                {code: 'FR', name: 'France'},
                {code: 'CA', name: 'Canada'},
                {code: 'TR', name: 'Turkey'},
                {code: 'IN', name: 'India'},
            ])
        }
    }, [user])
    const searchUserMedia= (id)=>{
        let saved = false
        if(userMedia){
            saved = userMedia.some(m => m.mediaId == id)
        }
        return saved
    }
    
    return (
        <DataContext value={{
            userMedia,
            genres,
            countries,
            searchUserMedia, 
            fetchUserMedia
            }}>
            {children}
        </DataContext>
    )
}

export const useDataInfo = () => {
    const context = useContext(DataContext)
    return context
};