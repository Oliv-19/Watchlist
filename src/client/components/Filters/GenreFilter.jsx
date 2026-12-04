import { useState } from "react"
import { Dropdown } from "../Dropdown"
import { useDataInfo } from "../DataContext"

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

export const GenreFilter = ({onSelect}) => {
    const {genres}= useDataInfo()
    const [genresCountry, setGenresCountry] = useState([])
    const onClick = (f) => {
        const filters = f()
        if(filters && filters.length > 0){
            onSelect(setGenresCountry, filters.map(g => g && {name: g, id:genresObj[g]}), 'genres')
        }
    }
    return (
        <> 
        <Dropdown options={genres} type="genre" title={'Genres'} 
            setFilters={onClick} 
            filters={genresCountry} />
        </>
    )
}