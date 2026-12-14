import { useState } from "react"
import { useDataInfo } from "../DataContext"
import { Dropdown } from "./Dropdown"
import { useEffect } from "react"
import { useLocation, useParams } from "react-router-dom"

const genresObj = {
    Animation : 16,
    Drama : 18,
    Comedy :35,
    Western :37,
    Crime :80,
    Documentary :99,
    Mystery :9648,
    Family: 10751,
    'Action & Adventure' : 10759,
    Kids:10762,
    News :10763,
    Reality:10764,
    "Sci-Fi & Fantasy" :10765,
    Soap : 10766,
    Talk : 10767,
    "War & Politics" :10768,
}
const genresMovies = {
    Animation : 16,
    Drama : 18,
    Comedy :35,
    Western :37,
    Crime :80,
    Documentary :99,
    Mystery :9648,
    Family: 10751,
    Action: 28,
    Adventure: 12,
    Fantasy : 14,
    History: 36,
    Horror: 27,
    Music: 10402,
    Romance: 10749,
    "Science Fiction":878,
    "TV-Movie": 10770,
    Thriller: 53,
    War: 10752
}
const allGenres = {
    Animation : 16,
    Drama : 18,
    Comedy :35,
    Western :37,
    Crime :80,
    Documentary :99,
    Mystery :9648,
    Family: 10751,
    Action: 28,
    Adventure: 12,
    Fantasy : 14,
    History: 36,
    Horror: 27,
    Music: 10402,
    Romance: 10749,
    "Science Fiction":878,
    "TV-Movie": 10770,
    Thriller: 53,
    War: 10752,
    'Action & Adventure' : 10759,
    Kids:10762,
    News :10763,
    Reality:10764,
    "Sci-Fi & Fantasy" :10765,
    Soap : 10766,
    Talk : 10767,
    "War & Politics" :10768,
}

export const GenreFilter = ({onSelect, initFilters, isCleared, type}) => {
    const location = useLocation()
    const [filtersGenre, setFiltersGenre] = useState(initFilters || [])
    let options = allGenres
    if( location.pathname == '/series' || type == 'series'){
        options = genresObj
    } else if(location.pathname == '/movies' || type == 'movies'){
        options = genresMovies
    }
    useEffect(() => {
        if((initFilters?.length == 0 && filtersGenre.length > 0) || isCleared){
            setFiltersGenre([])
        }
    }, [initFilters, isCleared])

    const onClick = (f) => {
        const filters = f()
        onSelect(setFiltersGenre, filters?.map(g => ({name: g, id: options[g]})) || [], 'genres')
        
    }
    return (
        <> 
        <Dropdown options={Object.keys(options)} type="genre" title={'Genres'} 
            setFilters={onClick} 
            filters={filtersGenre} />
        </>
    )
}