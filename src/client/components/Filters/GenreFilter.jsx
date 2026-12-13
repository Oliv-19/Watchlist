import { useState } from "react"
import { useDataInfo } from "../DataContext"
import { Dropdown } from "./Dropdown"
import { useEffect } from "react"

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

export const GenreFilter = ({onSelect, initFilters, isCleared}) => {
    const {genres}= useDataInfo()
    const [filtersGenre, setFiltersGenre] = useState(initFilters || [])
    useEffect(() => {
        if((initFilters?.length == 0 && filtersGenre.length > 0) || isCleared){
            setFiltersGenre([])
        }
    }, [initFilters, isCleared])

    const onClick = (f) => {
        const filters = f()
        onSelect(setFiltersGenre, filters?.map(g => ({name: g, id:genresObj[g]})) || [], 'genres')
        
    }
    return (
        <> 
        <Dropdown options={genres} type="genre" title={'Genres'} 
            setFilters={onClick} 
            filters={filtersGenre} />
        </>
    )
}