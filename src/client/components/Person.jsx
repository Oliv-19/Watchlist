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
import { getPerson } from "../services/people"
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/"
const POSTER_SIZE = "w342"

function Detail({title, info}){
    return (
        <div className="bg-(--color-text-bg) p-2 rounded-xl w-full">
            <h1 className="text-[1rem] font-medium border-b-2 border-b-indigo-300">{title}</h1>
            <p className="text-[0.9rem] ">{info}</p>
        </div>
    )
}

function Biography({data}){
    return (
        <div className=" w-full flex flex-col justify-center items-center gap-5  h-fit py-5 px-5">
            <h1 className="hidden sm:block text-3xl underline underline-offset-5 decoration-indigo-300 text-start w-full px-3">
                {data.name && data.name}
            </h1>
            {data.biography &&
                <div className="w-full h-fit sm:max-h-70 bg-(--color-text-bg) mx-5 sm:mx-0 p-4 
                    sm:p-8 rounded-xl">
                    <div className="w-full h-full max-h-90 text-[1rem] sm:text-[1.1rem] overflow-y-auto pr-2
                    [&::-webkit-scrollbar]:w-2
                    [&::-webkit-scrollbar-track]:rounded-full
                    [&::-webkit-scrollbar-thumb]:rounded-full
                    dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                    dark:[&::-webkit-scrollbar-thumb]:bg-neutral-400">
                        <p>{data.biography}</p>
                    </div>
                </div>
            }
            <div className={`w-full sm:hidden flex flex-col sm:flex-row justify-center px-5 gap-3 `}>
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
        <div className={`w-full md:w-50 lg:w-100 h-full flex flex-col items-center  justify-center gap-4 
            py-4 text-center`}> 
            <img className="h-70 lg:h-100 rounded-2xl" src={fullImageUrl} alt={data.name && data.name} />
             <h1 className=" sm:hidden text-3xl underline underline-offset-5 decoration-indigo-300 px-3">
                {data.name && data.name}
            </h1>
            {data.alsoKnownAs && data.alsoKnownAs.length >= 1 && (
                 <div className="bg-(--color-text-bg) p-2 rounded-xl w-fit sm:w-full">
                    <h1 className="text-[1rem] font-medium border-b-2 border-b-indigo-300">Also known as</h1>
                    {data.alsoKnownAs.map((name)=> 
                        <p key={name} className="text-[0.9rem] ">{name}</p>
                    )}
                </div>
            ) 
            }
            <div className="w-full hidden sm:flex flex-col justify-center gap-3">
                <Detail title='Birthday' info={data.birthday && format(parseISO(data.birthday), 'PP')} />
                <Detail title='Known for' info={data.knownFor && data.knownFor} />
                <Detail title='Birthplace' info={data.birthplace && data.birthplace} />

            </div>
        </div>
    )
}
const transformMedia = (data, mediaType) => {
    const seen = new Set()
    const mediaObj = data.filter((m) => {
        const isDuplicate = seen.has(m.id)
        seen.add(m.id)
        const string = m.character
        return !isDuplicate && !string.includes('Self')
    })
    .map((m) => ({
        media: {
            id: m.id,
            rating: m.voteAverage || m.vote_average,
            posterPath: m.poster_path,
            character : m.character,
            releaseDate: m.first_air_date && format(parseISO(m.first_air_date), 'PP'),
            title: m.name || m.title,
            mediaType: mediaType
        }
        })
    )
    return mediaObj
}

function Filmography({data}){
    const [pageNum, setPageNum] = useState(1)
    useEffect(()=>{
        setPageNum(()=> 1)
    }, [data])
    
    if(!data) return <LoadingSearchResults/>

    const totalPages = Math.ceil((data?.length || 0) / 20)
    const paginatedMedia = data.slice((pageNum - 1)* 20, pageNum * 20)
    
    return (
        <div className="w-full flex flex-col justify-center items-center ">
            <div className="w-fit xl:w-230 flex flex-row flex-wrap justify-center gap-5
                 sm:gap-8 px-2.5 py-3">
                {paginatedMedia?.map((m)=> 
                    <Card key={m.media.id+m.media.title} data={m.media}/>  
                )}
            </div>
            <div className="p-6">
                <Pagination actualPage={pageNum} setPageNum={setPageNum} length={totalPages}/>
            </div>
        </div>
    )
}


function Person() {
    let {id} = useParams()
    const [block, setBlock] = useState('TV')
    const [data, isLoading] = useData(async()=>{return await getPerson(id)}, [id]) 
    const filteredMedia = (data && data.media )? transformMedia(data?.media, 'series') : null
    const filteredMovies = (data && data.movies )? transformMedia(data?.movies, 'movie') : null
    const {filtersOrder, setFiltersOrder, changeOrder, media, order} = useFilterMedia(block == 'TV'? filteredMedia : filteredMovies , 'a-z')
    const orderOptions = ['a-z', 'release date', 'audience rating']
    if(isLoading){
        return <PersonLoading/>
    }
    const blocks = {
        TV: <Filmography data={media} mediaType={'series'}/>,
        Movies: <Filmography data={media} mediaType={'movie'} />,
    }
    const changeBlock = (e)=> {
        block != e.target.name && setBlock(e.target.name)
    }
    return (
        <>
            <div className="w-full h-fit bg-(--color-bg) text-(--color-text) md:px-3">
                <div className={`hidden h-fit sm:flex sm:justify-center  gap-5 px-5  py-10`}>
                    <BasicInfo data={data}/>
                    <div className="flex flex-col w-[75%]">
                        <Biography data={data}/>

                        <div className="bg-indigo-300 w-full m-auto h-0.5"/>

                        <div className="flex items-center justify-between p-5">
                            <nav className="text-center flex justify-evenly gap-5  w-fit">
                                {Object.keys(blocks).map((key)=> 
                                    <button key={key} name={key} onClick={changeBlock}  
                                        className={`${block == key && 'underline'} text-(--color-text) 
                                            cursor-pointer hover:text-gray-400 font-bold text-center 
                                            text-[1rem] sm:text-2xl`}>
                                        {key}
                                    </button>
                                )}
                            </nav>
                            <Dropdown options={orderOptions} title={'Order'} type="order" changeOrder={changeOrder}
                                filters={filtersOrder} setFilters={setFiltersOrder} inputType={'radio'} order={order}
                                />
                        </div>
                        {blocks[block]}
                    </div>
                </div>

                <div className="sm:hidden w-full h-fit bg-(--color-bg) text-(--color-text) ">
                    <div className={` h-fit sm:flex sm:justify-center  gap-5  py-10`}>
                        <BasicInfo data={data}/>
                        <Biography data={data}/>
                    </div>
                    <div className="bg-indigo-300 w-[93%] m-auto h-0.5"/>
                    <div className="flex items-center justify-center flex-col">
                        <nav className="text-center flex justify-evenly gap-10 pt-5">
                            {Object.keys(blocks).map((key)=> 
                                <button key={key} name={key} onClick={changeBlock}  
                                    className={`${block == key && 'underline'} text-(--color-text) 
                                        cursor-pointer hover:text-gray-400 font-bold text-center 
                                        text-[1rem] sm:text-2xl`}>
                                    {key}
                                </button>
                            )}
                        </nav>
                        <Dropdown options={orderOptions} title={'Order'} type="order" changeOrder={changeOrder}
                            filters={filtersOrder} setFilters={setFiltersOrder} inputType={'radio'} order={order}
                            />
                    </div>
                    {blocks[block]}
                </div>

            </div>
            
        </>
        
    )
}

export default Person