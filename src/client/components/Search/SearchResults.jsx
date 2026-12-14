import { useParams } from "react-router-dom";
import Card from "../Card";
import { useData } from "../hooks";
import { useState } from "react";
import { Pagination } from "../Pagination";
import { LoadingSearchResults } from "../Loading";
import Series from "./Series";

function SearchResults({type}) {
    const {query} = useParams()
    const [pageNum, setPageNum] = useState(1)
    const [filters, setFilters] = useState({sortBy: 'vote_count.desc', genres: '', country: ''})
    const series = type == 'search' ? useData({type: type, query, page: pageNum}) 
    : (type == 'series' ? useData({type: 'discoverSeries', filters, page: pageNum})
    : (type == 'movies' && useData({type: 'discoverMovies', filters, page: pageNum})))
    console.log(series);
    
    if(series == null){
        return <LoadingSearchResults />
    }
    
    return (
        <div className="flex flex-col min-h-fit h-full items-center bg-(--color-bg-2) py-5">
            {type == 'search' ? (
                <>
                    <div className="h-fit text-white/70 text-[0.93rem] font-medium">
                        {series.totalPages || series.total_pages > 0 ? `${series.totalPages || series.total_pages}  ${series.totalPages || series.total_pages > 1 ? 'results' : 'result'}` 
                            : 'No media found'}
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