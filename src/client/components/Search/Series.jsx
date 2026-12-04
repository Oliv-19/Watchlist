import { useFilterMedia } from "../hooks/filterMedia"
import { LoadingSearchResults } from "../Loading"
import { Dropdown } from "../Dropdown"
import Card from "../Card"
import { CountryFilter } from "../Filters/CountryFilter"
import { GenreFilter } from "../Filters/GenreFilter"

function Series({ series, setFilters}) {
    const {orderOptions} = useFilterMedia()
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
                <Dropdown options={orderOptions} title={'Order'} type="order" 
                    setFilters={(f) => {addToFilters(f, 'sortBy')}} inputType={'radio'} 
                    />
            </div>

            <div className="w-full min-h-130 h-fit flex flex-row flex-wrap justify-evenly gap-5 p-2.5">
            {series?.results?.map((serie) => <Card data={serie} key={serie.id}></Card>)}
            </div>
        </>
    )
}

export default Series