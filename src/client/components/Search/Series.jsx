import { useState } from "react"
import { useDataInfo } from "../DataContext"
import { useData } from "../hooks"
import { useFilterMedia } from "../hooks/filterMedia"
import { LoadingSearchResults } from "../Loading"
import { Dropdown } from "../Dropdown"
import Card from "../Card"
import { Pagination } from "../Pagination"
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

function Series() {
    const [pageNum, setPageNum] = useState(1)
    const [filters, setFilters] = useState({sortBy: 'first_air_date.desc', genres: '', country: ''})
    
    const {genres, countries}= useDataInfo()
    const {orderOptions} = useFilterMedia()
    const series = useData({type: 'discoverSeries', filters, page: pageNum})
    
    const addToFilters = (f, type) =>{
        const filter = f()
        setFilters(prev => ({...prev, [type]: type == 'genres' ? genresObj[filter] : filter}))
    }
    if(series?.results == null){
        return <LoadingSearchResults />
    }
    
    return (
        <>
            <div className="w-full md:w-[85%] flex items-center justify-center lg:justify-end gap-x-5
            md:gap-8 lg:py-2 flex-wrap">
                <Dropdown options={countries} type="countries" title={'Countries'} 
                    setFilters={(f) => {addToFilters(f, 'country')}} />
                <Dropdown options={genres} type="genre" title={'Genres'} 
                    setFilters={(f) => {addToFilters(f, 'genres')}} />
                <Dropdown options={orderOptions} title={'Order'} type="order" 
                    setFilters={(f) => {addToFilters(f, 'sortBy')}} inputType={'radio'} 
                    />
            </div>

            <div className="w-full min-h-130 h-fit flex flex-row flex-wrap justify-evenly gap-5 p-2.5">
            {series?.results?.map((serie) => <Card data={serie} key={serie.id}></Card>)}
            </div>
            <div className="p-6">
                <Pagination actualPage={pageNum} setPageNum={setPageNum} length={series.totalPages || series.total_pages}/>
            </div>
        </>
    )
}

export default Series