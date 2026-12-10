import { useState } from "react"
import { Link } from "react-router-dom"
import { ErrorMessage } from "../ErrorPage"
import { useMediaData } from "./MediaContext"
import Card from "../Card"
import { Icon } from "../Icons"

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/"
const POSTER_SIZE = "w342"

const Images = ({data, country}) => { 
    
    if(data == undefined || data.length == 0){
        return <ErrorMessage message='No data found'/>
    }
    return (
        <>
            {data.filter((e) => e.iso_3166_1 == country || e.iso_3166_1 == 'US')
            .slice(0,20)
            .map((element) => <img src={`${IMAGE_BASE_URL}${POSTER_SIZE}${element.file_path}`} key={element.file_path}
                className='rounded border border-(--color-bg-light)/30'/>)}
        </>
    )
}


const Cast = ({data}) => { 
    
    if(data == undefined || data.length == 0){
        return <ErrorMessage message='No data found'/>
    }
    return (
        <>
        {data.sort((a,b)=> a.order - b.order).map((cast)=> 
            <Link to={`/actor/${cast.id}`} key={cast.id}>
                <div title={cast.name} className="h-60 sm:h-87.5 relative w-35 sm:w-50 flex justify-between 
                    items-center flex-col hover:scale-[1.1] transition-transform duration-300">
                          {cast.profilePath ? 
                          (
                            <>
                            <img src={`${IMAGE_BASE_URL}${POSTER_SIZE}${cast.profilePath}`} alt={cast.name}
                            className='w-full h-60 sm:h-80 rounded border border-(--color-bg-light)/30'/>
                            </>
                          ): (
                            <>
                            <div className='w-full h-60 sm:h-80 rounded border-3 border-(--color-bg-light)/30 
                              relative flex justify-center items-center bg-(--color-bg)'>
                              <Icon title={'brokenImage'} style={'w-40 fill-(--color-bg-light)/50'}/>
                            </div>
                            </>
                          )
                          }
                          <p  className='text-[0.8rem] sm:text-[1rem]  sm:font-bold text-(--color-text)'>{cast.name}</p>
                          <p className="text-[0.6rem] sm:text-[0.9rem] text-gray-300">{cast.character} </p>
                      </div>
            </Link>
        )}
        </>
    )
}

const Similar = ({data}) => {
    return (
        <>
        {data.map((similar)=> 
            <Card data={{...similar, name: similar.title}} key={similar.id}/>
        )}
        </>
    )
}

export const MediaNav = () => {
    const [block, setBlock] = useState('Cast')
    const {data} = useMediaData()
    if(data == null){
        return <div>Loading...</div>
    }
    const posters = data.images?.posters?.sort((a,b) => a.vote_average - b.vote_average)
    const backdrops = data.images?.backdrops?.sort((a,b) => a.vote_average - b.vote_average)
    const blocks = {
        Cast: <Cast data={data.cast} />,
        Similar: <Similar data={data.similar} />,
        Backdrops: <Images data={backdrops} country={data.originCountry}/>,
        Posters: <Images data={posters} country={data.originCountry} />,
    }
    const changeBlock = (e)=> {
        block != e.target.name && setBlock(e.target.name)
    }
    return (
        <div className="bg-(--color-bg) h-fit w-full ">
            <nav className="text-center flex justify-evenly gap-3 pt-10">
                {Object.entries(blocks).map(([key,val])=> 
                    <button key={key} name={key} onClick={changeBlock}  
                        className={`${block == key && 'underline'} text-(--color-text) 
                            cursor-pointer hover:text-gray-400 font-bold text-center 
                            text-[1rem] sm:text-3xl`}>
                        {key}
                    </button>
                )}
            </nav>
            <div className="sm:mx-20 ">
                <div className="flex flex-wrap justify-center md:gap-8 py-5 w-full
                    gap-x-3 gap-y-5">
                    
                    {blocks[block]}
                </div>
            </div>
        </div>
    )
}