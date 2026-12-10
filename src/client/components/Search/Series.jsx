import { LoadingSearchResults } from "../Loading"
import Card from "../Card"
import { CountryFilter } from "../Filters/CountryFilter"
import { GenreFilter } from "../Filters/GenreFilter"
import { OrderFilter } from "../Filters/OrderFilter"

function Series({ series, setFilters}) {
    const addToFilters = (setter, filters, type) =>{
        if(filters && filters.length > 0  ){
            setter(type == 'genres'? filters.map(f=> f.name) : filters)
            setFilters(prev => ({...prev, [type]: type == 'genres'? filters.map(f => f.id) : filters}))
        }
    }
    if(series?.results == null){
        return <LoadingSearchResults />
    }
    
    return (
        <>
            <div className="w-full md:w-[85%] flex items-center justify-center lg:justify-end gap-x-5
            md:gap-8 lg:py-2 flex-wrap">
                <CountryFilter onSelect={addToFilters} />
                <GenreFilter onSelect={addToFilters} />
                <OrderFilter setFilters={setFilters}/>
            </div>
            <div className="h-fit text-white/70 text-[0.93rem] font-medium w-full text-center">
                {series.totalPages || series.total_pages > 0 ? 
                `${series.totalPages || series.total_pages}  ${series.totalPages || series.total_pages > 1 ? 'results' : 'result'}` 
                : 'No media found'}
            </div>
            <div className="w-full min-h-130 h-fit flex flex-row flex-wrap justify-evenly gap-5 p-2.5">
            {series?.results?.map((serie) => <Card data={serie} key={serie.id}></Card>)}
            </div>
        </>
    )
}

export default Series