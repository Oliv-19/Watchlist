import { useParams } from "react-router-dom";
import Card from "../Card";
import { useData } from "../hooks";
import { useState } from "react";
import { Pagination } from "../Pagination";
import { LoadingSearchResults } from "../Loading";
import Series from "./Series";
import { Dropdown } from "../Filters/Dropdown";
import { useEffect } from "react";
import { ErrorMessage } from "../ErrorPage";

function SearchResults({type}) {
    const {query} = useParams()
    const mediaTypeOptions = ['all', 'series', 'movies']
    const [pageNum, setPageNum] = useState(1)
    const [mediaType, setMediaType] = useState(JSON.parse(sessionStorage.getItem('media_type_search') )||['all'])
    const [filters, setFilters] = useState({sortBy: 'vote_count.desc', genres: '', country: ''})
    const endpoint = (type == 'search' && `search/${mediaType}/${query}/${pageNum}`) 
        || (type == 'series' && `discoverSeries?${filters.sortBy && `sortBy=${filters.sortBy}`}${filters.genres && `&genres=${filters.genres}`}${filters.country&& `&country=${filters.country}`}${pageNum && `&page=${pageNum}`}`) 
        || (type == 'movies' &&`discoverMovies?${filters.sortBy && `sortBy=${filters.sortBy}`}${filters.genres && `&genres=${filters.genres}`}${filters.country&& `&country=${filters.country}`}${pageNum && `&page=${pageNum}`}`) 
    const [series, isLoading] = useData(endpoint, [type, query, pageNum, mediaType, filters.country, filters.sortBy, filters.genres])

    useEffect(()=> {
        mediaType && sessionStorage.setItem('media_type_search', JSON.stringify(mediaType))
    }, [mediaType])
    useEffect(()=>{
        setPageNum(()=> 1)
    }, [filters.country, filters.genres, filters.sortBy])
    if(isLoading){
        return <LoadingSearchResults />
    }
    if(series == null){
        return <ErrorMessage message={'No data found'}/>
    }
    const totalResults = (series.totalPages || series.total_pages) == 1 ? 
        `${series.data.length} ${(series.data.length > 1)? 'results' : 'result'}` 
        : ((series.totalPages || series.total_pages) > 0 ? 
        `${(series.totalPages || series.total_pages)} pages`
        :'No media found')
    
    return (
        <div className="flex flex-col min-h-fit h-full items-center bg-(--color-bg-2) py-5">
            {type == 'search' ? (
                <>
                    <Dropdown options={[...mediaTypeOptions, 'person']} title={'Type'}
                        filters={mediaType} setFilters={setMediaType} />
                    <div className="h-fit text-white/70 text-[0.93rem] font-medium">
                        {totalResults}
                    </div>
                    <div className="w-full min-h-130 h-fit flex flex-row flex-wrap justify-evenly gap-5 p-2.5">
                    {series?.data?.map((serie) => <Card data={serie} key={serie.id}></Card>)}
                    </div>
                </>
            ) : (
                <Series series={series} setFilters={setFilters}/>
            )
            }
            <div className="p-6">
                <Pagination actualPage={pageNum} setPageNum={setPageNum} length={series.totalPages || series.total_pages}/>
            </div>

        </div>
    )
}

export default SearchResults