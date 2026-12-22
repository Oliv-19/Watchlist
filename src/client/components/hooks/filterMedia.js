import { useEffect } from "react"
import { useMemo } from "react"
import { useState } from "react"
import { useLocation } from "react-router-dom"

export const useFilterMedia = (initialData = [], defaultOrder = ['added']) => {
    const [filtersGenre, setFiltersGenre] = useState(JSON.parse(sessionStorage.getItem('filters_genre')) || [])
    const [filtersStatus, setFiltersStatus] = useState(JSON.parse(sessionStorage.getItem('filters_status')) || [])
    const [filtersCountry, setFiltersCountry] = useState(JSON.parse(sessionStorage.getItem('filters_country') )|| [])
    const [filtersOrder, setFiltersOrder] = useState(JSON.parse(sessionStorage.getItem('filters_order') )|| defaultOrder)
    const [mediaType, setMediaType] = useState(JSON.parse(sessionStorage.getItem('media_type') )||['all'])
    const [order, setOrder] = useState('desc')
    const statusOptions = ['watchlist', 'finished', 'dropped']
    const mediaTypeOptions = ['all', 'series', 'movies']
    const orderOptions = ['a-z', 'release date', 'audience rating', 'rating', 'added']
    const changeOrder = (o)=>{
        if(o == 'asc' || o == 'desc'){
            setOrder(o)
        }
    }
    const clearFilters = () => {
        setFiltersCountry([])
        setFiltersGenre([])
        setFiltersOrder(defaultOrder)
        setMediaType(['all'])
        setFiltersStatus([])
    }
    useEffect(()=> {
        filtersCountry && sessionStorage.setItem('filters_country', JSON.stringify(filtersCountry))
    }, [filtersCountry])
    useEffect(()=> {
        filtersGenre && sessionStorage.setItem('filters_genre', JSON.stringify(filtersGenre))
    }, [filtersGenre])
    useEffect(()=> {
        filtersOrder && sessionStorage.setItem('filters_order', JSON.stringify(filtersOrder))
    }, [filtersOrder])
    useEffect(()=> {
        filtersStatus && sessionStorage.setItem('filters_status', JSON.stringify(filtersStatus))
    }, [filtersStatus])
    useEffect(()=> {
        mediaType && sessionStorage.setItem('media_type', JSON.stringify(mediaType))
    }, [mediaType])
    const location = useLocation()
    
    const filteredMedia = useMemo(() => {
        if(!initialData || initialData.length == 0){
            return []
        } 
        console.log(initialData);
        
        let result = [...initialData]
        if(location.pathname == '/profile'){
            if(filtersStatus.length > 0){
                result = result.filter(media => filtersStatus.includes(media.status))
            }
            if(filtersGenre.length > 0){
                result = result.filter(media => filtersGenre.every((g => media.media.genres.includes(g)) )) 
            }
            if(filtersCountry.length > 0){
                result = result.filter(media => filtersCountry.includes(media.media.originCountry)) 
                
            }
            if(mediaType[0] == 'all'){
                result = result
            }else if (mediaType[0] == 'series'){
                result = result.filter(media => media.media.mediaType == 'series')
            }else if (mediaType[0] == 'movies'){
                result = result.filter(media => media.media.mediaType == 'movie')
            }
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
                        const dateA = a?.media?.releaseDate ? new Date(a.media.releaseDate).getTime() : 10000000000000
                        const dateB = b?.media?.releaseDate ? new Date(b.media.releaseDate).getTime() : 10000000000000
                        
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
                    case 'added':{
                        return order == 'asc' ? -1 : 1
                    }
                
                }
            })
    
        }
        console.log(result);
        
        return result
    }, [order, initialData, filtersCountry, filtersGenre, filtersStatus, filtersOrder, mediaType])
    
    return {
        media: filteredMedia,
        filtersGenre,
        filtersStatus,
        filtersCountry,
        filtersOrder,
        setFiltersGenre,
        setFiltersStatus,
        setFiltersCountry,
        setFiltersOrder,
        setMediaType,
        changeOrder,
        order,
        mediaType,
        statusOptions,
        mediaTypeOptions,
        orderOptions,
        clearFilters
    }
        
}