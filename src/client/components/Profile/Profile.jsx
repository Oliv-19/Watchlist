import { MediaCard } from "./MediaCard"
import { Filter } from "./Filter"
import { ProfileProvider, useProfileData } from "./ProfileContext"
import { LoadingWatchList } from "../Loading"
import { useData } from "../hooks/index"
import { getUserMedia } from "../../services/user"
import { ErrorMessage } from "../ErrorPage";
import { useState } from "react"
import { useEffect } from "react"
import { Pagination } from "../Pagination"

const UserMedia = () => {
    const {media, isLoading}= useProfileData()
    const [pageNum, setPageNum] = useState(1)
    useEffect(()=>{
        setPageNum(()=> 1)
    }, [media])
    if(isLoading || media?.length == 0) return <LoadingWatchList />
    if(media == null) return <ErrorMessage message={'No media found'}/>

    const totalPages = Math.ceil((media.length || 0) / 20)
    const paginatedMedia = media.slice((pageNum - 1)* 20, pageNum * 20)
    
    return(
        <>
        <div className="h-fit text-white/70 text-[0.93rem] font-medium">
            {media.length > 0 ? `${media.length}  ${media.length > 1 ? 'results' : 'result'}` 
                : 'No media found'}
        </div>
        <div className="flex flex-wrap justify-center items-center md:gap-3.5 lg:gap-5
            lg:py-4 xl:gap-2 2xl:gap-7">
            {paginatedMedia.map((serie) => 
                <MediaCard serie={serie}
                key={serie.media.id} />
            )}
        </div>
        <div className="p-6">
            <Pagination actualPage={pageNum} setPageNum={setPageNum} length={totalPages}/>
        </div>
        </>
    )
}

const Content = () => {
    return (
        <>
            <div className="bg-(--color-bg) w-full min-h-fit h-full py-2 sm:p-10 flex flex-col items-center">
                <Filter/>
                <UserMedia />
            </div>
        </>
    )
}


export const Profile = () => {
    const [data, isLoading] = useData(async()=>{return await getUserMedia()}, [])
    return (
        <>
        <ProfileProvider data={data} isLoading={isLoading}>
            <Content/>
        </ProfileProvider>
        </>
    )
}