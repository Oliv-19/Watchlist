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
    const series = type == 'search' && useData({type: type, query, page: pageNum})
    
    if(series == null){
        return <LoadingSearchResults />
    }
    
    return (
        <div className="flex flex-col min-h-fit h-full items-center bg-(--color-bg-2) py-5">
            {type == 'search' ? (
                <>
                    <div className="w-full min-h-130 h-fit flex flex-row flex-wrap justify-evenly gap-5 p-2.5">
                    {series.map((serie) => <Card data={serie} key={serie.id}></Card>)}
                    </div>
                    <div className="p-6">
                        <Pagination actualPage={pageNum} setPageNum={setPageNum} length={series.totalPages}/>
                    </div>
                </>
            ) : (
                <Series />
            )
            }

        </div>
    )
}

export default SearchResults