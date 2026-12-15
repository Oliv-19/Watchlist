import { useParams } from "react-router-dom"
import { format, parseISO } from "date-fns"
import Card from "./Card"
import { useData } from "./hooks"
import { LoadingSearchResults, PersonLoading } from "./Loading"
import { useFilterMedia } from "./hooks/filterMedia"
import { Dropdown } from "./Filters/Dropdown"
import { Pagination } from "./Pagination"
import { useState } from "react"
import { useEffect } from "react"
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/"
const POSTER_SIZE = "w342"

function Detail({title, info}){
    return (
        <div className="bg-(--color-text-bg) p-2 rounded-xl w-full sm:w-50">
            <h1 className="text-[1rem] font-medium border-b-2 border-b-indigo-300">{title}</h1>
            <p className="text-[0.9rem] ">{info}</p>
        </div>
    )
}

function Biography({data}){
    return (
        <div className=" flex flex-col justify-center gap-8 ">
            <div className=" sm:w-200 h-fit sm:max-h-70 bg-(--color-text-bg) mx-5 sm:mt-10  sm:mx-0 p-4 sm:p-8 rounded-xl">
                <div className="w-full h-full max-h-90 text-[1rem] sm:text-[1.1rem] overflow-y-auto
                [&::-webkit-scrollbar]:w-2
                [&::-webkit-scrollbar-track]:rounded-full
                [&::-webkit-scrollbar-thumb]:rounded-full
                dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                dark:[&::-webkit-scrollbar-thumb]:bg-neutral-400">
                    <p>{data.biography && data.biography}</p>
                </div>
            </div>
            <div className="w-full flex flex-col sm:flex-row justify-center px-5 gap-3 ">
                <Detail title='Known for' info={data.knownFor && data.knownFor} />
                <Detail title='Birthplace' info={data.birthplace && data.birthplace} />
                <Detail title='Birthday' info={data.birthday && format(parseISO(data.birthday), 'PP')} />
            </div>
        </div>
    )
}
function BasicInfo({data}){
    const fullImageUrl = `${IMAGE_BASE_URL}${POSTER_SIZE}${data.profilePath && data.profilePath}`
    return (
        <div className="w-full sm:w-100 h-full flex flex-col items-center  justify-center gap-4 py-4 text-center"> 
            <img className="h-70 rounded-2xl" src={fullImageUrl} alt={data.name && data.name} />
            <h1 className="text-2xl underline underline-offset-5 decoration-indigo-300">{data.name && data.name}</h1>
            {data.alsoKnownAs && data.alsoKnownAs.length >= 1 && (
                <ul className="bg-(--color-text-bg) p-2 px-4 rounded-xl w-40 text-start">
                    <h1 className="text-[1rem] font-medium border-b-2 border-b-indigo-300">Also known as</h1>
                    {data.alsoKnownAs.map((name)=>
                        <li key={name} className="text-[0.8rem]">{name}</li>) 
                    }
                </ul>
            ) 
            }
        </div>
    )
}

function Filmography({data}){
    const [pageNum, setPageNum] = useState(1)
    if(!data) return <LoadingSearchResults/>
    const seen = new Set()
    if(data.length > 20 ){
        console.log(data.length);
        
    }
    const mediaObj = data.filter((m) => {
        const isDuplicate = seen.has(m.id)
        seen.add(m.id)
        return !isDuplicate
    })
    .map((m) => ({
        media: {
            id: m.id,
            rating: m.voteAverage,
            posterPath: m.poster_path,
            character : m.character,
            releaseDate: m.first_air_date && format(parseISO(m.first_air_date), 'PP'),
            title: m.name,
            mediaType: 'series'
        }
        })
    )
    const {filtersOrder, setFiltersOrder, changeOrder, media, order} = useFilterMedia(mediaObj)
    const orderOptions = ['a-z', 'release date', 'audience rating']
    const totalPages = Math.ceil((media?.length || 0) / 20)
    const paginatedMedia = media.slice((pageNum - 1)* 20, pageNum * 20)
    
    return (
        <div className="w-full flex flex-col justify-center items-center mt-5">
                <Dropdown options={orderOptions} title={'Order'} type="order" changeOrder={changeOrder}
                    filters={filtersOrder} setFilters={setFiltersOrder} inputType={'radio'} order={order}
                    />
            <div className="w-fit md:w-290 flex flex-row flex-wrap justify-center md:justify-start gap-5 sm:gap-8 px-2.5 py-10">
                {paginatedMedia?.map((serie)=> {
                    const string = serie.media.character
                    if(!string.includes('Self'))
                        return <Card key={serie.media.id+serie.media.title} data={serie.media}/> 
                    }
                )}
            </div>
            <div className="p-6">
                <Pagination actualPage={pageNum} setPageNum={setPageNum} length={totalPages}/>
            </div>
        </div>
    )
}

function Person() {
    const {id} = useParams()
    const data = useData({type: 'person', id})
    
    if(data == null){
        return <PersonLoading/>
    }
    return (
        <>
            <div className="w-full h-fit bg-(--color-bg) text-(--color-text) ">
                <div className=" h-fit sm:flex  gap-5  py-10">
                    <BasicInfo data={data}/>
                    <Biography data={data}/>
                </div>
                <div className="bg-indigo-300 w-[93%] m-auto h-0.5"></div>
                <Filmography data={data.media}/>
            </div>
            
        </>
        
    )
}

export default Person