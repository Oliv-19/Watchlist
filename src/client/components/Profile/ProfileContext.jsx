import { useState, createContext, useContext, useMemo} from 'react';
import { useDataInfo } from '../DataContext';

const ProfileContext = createContext(null)

export const ProfileProvider = ({children}) => {
    const {userMedia} = useDataInfo()
    const [filtersGenre, setFiltersGenre] = useState([])
    const [filtersStatus, setFiltersStatus] = useState([])
    const [filtersCountry, setFiltersCountry] = useState([])
    const [filtersOrder, setFiltersOrder] = useState([])
    const [order, setOrder] = useState('desc')
    const changeOrder = (o)=>{
        if(o == 'asc' || o == 'desc'){
            setOrder(o)
        }
    }

    const filteredMedia = useMemo(() => {
        if(!userMedia) return []
        let result = [...userMedia]

        if(filtersStatus.length > 0){
            result = result.filter(media => filtersStatus.includes(media.status))
        }
        if(filtersGenre.length > 0){
            result = result.filter(media => filtersGenre.every((g => media.media.genres.includes(g)) )) 
        }
        if(filtersCountry.length > 0){
            result = result.filter(media => filtersCountry.includes(media.media.originCountry)) 
            
        }
        if(filtersOrder[0]){
            result.sort((a,b)=> {
                switch (filtersOrder[0]){
                    case 'a-z': {
                        return order == 'asc' 
                        ? a?.media?.title?.localeCompare(b?.media?.title)
                        : b?.media?.title?.localeCompare(a?.media?.title)

                    }
                    case 'release date' : {
                        const dateA = a?.media?.releaseDate ? new Date(a.media.releaseDate).getTime() : 0
                        const dateB = b?.media?.releaseDate ? new Date(b.media.releaseDate).getTime() : 0
                        return (order == 'asc')
                        ? dateA - dateB
                        : dateB - dateA
                    }
                    case 'audience rating' : {
                        return (order == 'asc' && Object.hasOwn(b.media, 'rating') && Object.hasOwn(a.media, 'rating'))
                        ? a?.media?.rating - b?.media?.rating
                        : b?.media?.rating - a?.media?.rating  
                    }
                    case 'rating':{
                        return (order == 'asc' && Object.hasOwn(b, 'userRating') && Object.hasOwn(a, 'userRating'))
                        ? a?.userRating - b?.userRating
                        : b?.userRating - a?.userRating  
                    }
                
                }
            })
    
        }
        return result
    }, [order, userMedia, filtersCountry, filtersGenre, filtersStatus, filtersOrder])

    
    return (
        <ProfileContext value={{
            media: filteredMedia, 
            filtersGenre,
            filtersStatus,
            filtersCountry,
            filtersOrder,
            setFiltersGenre,
            setFiltersStatus,
            setFiltersCountry,
            setFiltersOrder,
            changeOrder,
            order
            }}>
            {children}
        </ProfileContext>
    )
}

export const useProfileData = () => {
    const context = useContext(ProfileContext)
    return context
};