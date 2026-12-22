import { format, parseISO } from "date-fns"
import { Icon } from "../Icons"
import { Link } from "react-router-dom"
import { saveUserMedia, deleteUserMedia } from "../../services/user"
import { useAuth } from "../AuthContext"
import { useMediaData } from "./MediaContext"
import { useState } from "react"

const Details = ({title, info}) => {
    return(
        <div className="sm:ml-20 flex gap-1.5 items-center text-(--color-text)">
            <Icon title={title && title} style={'w-6 fill-(--color-text)'}/>
            {info && info}
        </div>
    )
}
export const LeftInfo = () => {
    const {data} = useMediaData()
    if(!data) return null
    return(
        <div className="text-(--color-text) sm:w-90 text-center flex flex-col gap-4 
            text-[18px] mt-5 justify-center">
            <h1 className="text-4xl ">{data.title && data.title}</h1>
            {data.originalTitle != data.title && (<h5>{data.originalTitle}</h5>)  }
            <div className="max-h-80 sm:px-5 w-full overflow-y-auto
                [&::-webkit-scrollbar]:w-2
                [&::-webkit-scrollbar-track]:rounded-full
                [&::-webkit-scrollbar-thumb]:rounded-full
                dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                dark:[&::-webkit-scrollbar-thumb]:bg-neutral-400">
                <p className={`p-3 sm:p-0 w-full text-[1rem] font-medium `}>
                    {data.overview && data.overview}
                </p>
                    
            </div>
            
        </div>
    )
}
const Dialog = ({isOpen, close, deleteMedia}) => {
    return (
        <>
        {isOpen && <>
           <div className={`overflow-hidden  ${!isOpen && 'pointer-events-none' } absolute 
             top-0 z-5 right-0  h-full w-full flex items-center justify-center`}>
                <div onClick={close} className={`fixed ${isOpen && 'bg-black/50'} inset-0`} />
                <div className="fixed top-50 sm:top-auto bg-(--color-bg-light) w-fit h-fit p-5 text-(--color-bg) 
                    rounded-2xl font-medium">
                    <p>Are you sure you want to delete this media?</p>
                    <div className="flex w-full justify-evenly mt-4">
                        <button onClick={close} className="border-2 cursor-pointer 
                            border-(--color-bg)/70 p-1 rounded">
                            Cancel
                        </button>
                        <button onClick={deleteMedia} className="border-2 cursor-pointer  
                            border-red-700 p-1 rounded bg-red-700 text-(--color-text)">
                            Delete
                        </button>

                    </div>
                </div>
            </div>
        </>}
        </>
    )
}

export const RightInfo = () => {
    const {data, saved, setIsSaved} = useMediaData()
    const [openModal, setOpenModal] = useState(false)
    const {user} = useAuth()
    if(!data) return null
    const times = data?.episodeRunTime && data.episodeRunTime;
    const min = times ?  Math.min(...times) : null
    const max =times ? Math.max(...times) : null
    const release = data.releaseDate? format(parseISO(data.releaseDate), 'PP'): '?'
    const finished = data.finishedDate? format(parseISO(data.finishedDate), 'PP'): '?'
    const runtime = data.runtime? `${Math.floor(data.runtime/ 60)}h ${String(data.runtime % 60).padStart(2, '0')}m`  : null
    const add = async() => {
        try{
            await saveUserMedia(data.id)
            setIsSaved(true)
        }catch{
            console.error("Couldn't save media");
            
        }
    }
    const deleteMedia = async() => {
        try{
            await deleteUserMedia(data.id)
            setIsSaved(false)
            setOpenModal(false)
            console.log('media deleted ', data.id);
            
        }catch{
            console.error("Couldn't save media");
            
        }
    }
    if(data.mediaType == 'movie'){
        return (
            <div className="w-full sm:w-70 flex flex-col justify-center text-(--color-text)">
            <div className="w-full h-20 flex items-center justify-center">
                {user && 
                <>
                    <Dialog isOpen={openModal} close={() => setOpenModal(false)} deleteMedia={deleteMedia} />
                    {saved? (
                        <>
                        <Icon title={'savedMedia'} style={`fill-(--color-text) w-10 `} />
                        <button className="h-full cursor-pointer" onClick={() => setOpenModal(true)}>
                            <Icon title={'deleteMedia'} style={`
                            w-10 fill-(--color-text) hover:fill-red-400 focus:fill-red-400`} />
                        </button>
                        </>
                    ):(
                        <button className="h-full cursor-pointer" onClick={add}>
                            <Icon title={'add'} style={`stroke-3 stroke-(--color-text)
                            hover:fill-(--color-text) focus:fill-(--color-text)
                            w-8 fill-transparent `} />
                        </button>

                    )}
                </>
                }
            </div>
            <div className="text-(--color-text) p-8 sm:p-0 w-full text-center flex flex-row flex-wrap 
                sm:flex-col gap-4 text-[1rem] justify-center sm:items-start ">
               
                <Details title='rating' info={`${data.rating && data.rating.toFixed(1)}`}/>
                <Details title={'Countries'} info={data.originCountry}/>

                {(data?.runtime && data.runtime > 0) && <Details title='episodes' info={`${runtime}`}/>}
                
                {data.genres?.map((g) => <Details key={g} title='Genres' info={g}/>)}
                <Details title='calendar' info={release}/> 
                {data.status && 
                <div className="w-full flex items-center justify-center">
                    <div className="gap-1.5  text-(--color-bg) bg-(--color-bg-light)
                    p-3 rounded-xl font-bold min:w-35 tracking-wide">
                        {data.status}
                    </div>

                </div>
                }
            </div>
        </div>
        )
    }
    
    return(
        <div className="w-full sm:w-80 flex flex-col justify-center text-(--color-text)">
            <div className="w-full h-20 flex items-center justify-center">
                {user && 
                <>
                    <Dialog isOpen={openModal} close={() => setOpenModal(false)} deleteMedia={deleteMedia} />
                    {saved? (
                        <>
                        <Icon title={'savedMedia'} style={`fill-(--color-text) w-10 `} />
                        <button className="h-full cursor-pointer" onClick={() => setOpenModal(true)}>
                            <Icon title={'deleteMedia'} style={`
                            w-10 fill-(--color-text) hover:fill-red-400 focus:fill-red-400`} />
                        </button>
                        </>
                    ):(
                        <button className="h-full cursor-pointer" onClick={add}>
                            <Icon title={'add'} style={`stroke-3 stroke-(--color-text)
                            hover:fill-(--color-text) focus:fill-(--color-text)
                            w-8 fill-transparent `} />
                        </button>

                    )}
                </>
                }
            </div>
            <div className="text-(--color-text) p-8 sm:p-0 w-full text-center flex flex-row flex-wrap sm:flex-col gap-4 text-[1rem] justify-center sm:items-start">
               
                <Details title='rating' info={`${data.rating && data.rating.toFixed(1)}`}/>
                <Details title={'Countries'} info={data.originCountry}/>
                <Details title='episodes' info={`${data.seasons && data.seasons} Seasons`}/>
                <Details title='episodes' info={`${data.episodes && data.episodes} Episodes`}/>

                {times > 0 && <Details title='episodes' info={`${times >1 
                    ? (min == max ? `${min} min/ep`:`${min}-${max} min/ep`) 
                    : `${data.episodeRunTime[0]} min/ep`}`}/>}
                
                {data.genres?.map((g) => <Details key={g} title='Genres' info={g}/>)}
                <Details title='calendar' info={`${release} - ${finished}`}/> 
                {data.status && 
                <div className="w-full flex items-center justify-center">
                    <div className="gap-1.5  text-(--color-bg) bg-(--color-bg-light)
                    p-3 rounded-xl font-bold min:w-35 tracking-wide">
                        {data.status}
                    </div>

                </div>
                }
                {data.creators?.length >=1  &&
                    <div className="text-(--color-text) flex justify-evenly w-full flex-wrap">
                        <h1 className="w-full font-bold">{data.creators && (data.creators.length > 1? 'Creators': 'Creator')}</h1>
                        {data.creators.map((creator)=> <Link title="Creator" className="underline underline-offset-5" key={creator.id} to={`/author/${creator.id}`} state={creator.id}>{creator.name}</Link>)}
                    </div>
                }
            </div>
        </div>
    )
}
