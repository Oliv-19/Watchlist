import { useEffect, useState } from "react"
import { MediaCard } from "./MediaCard"
import { Filter } from "./Filter"
import { ProfileProvider, useProfileData } from "./ProfileContext"
import { LoadingWatchList } from "../Loading"
import { useDataInfo } from "../DataContext"

const UserMedia = () => {
    const {media}= useProfileData()
    return(
        <>
        <div className="flex flex-wrap sm:justify-start justify-center items-center xl:w-[94%] 2xl:w-[90%] md:gap-3.5 lg:gap-5
            lg:py-4 xl:gap-2 2xl:gap-7">
            {media.map((serie) => 
                <MediaCard serie={serie}
                key={serie.media.id} />
            )}
        </div>
        </>
    )
}

const Content = () => {
    const {media}= useProfileData()
    if(!media) return <LoadingWatchList />
    return (
        <>
            <div className="bg-(--color-bg) w-full min-h-fit h-full py-2 sm:p-10 flex flex-col items-center">
                <Filter/>
                 <div className="h-fit text-white/70 text-[0.93rem] font-medium">
                    {media.length > 0 ? `${media.length}  ${media.length > 1 ? 'results' : 'result'}` 
                        : 'No media found'}
                </div>
                <UserMedia />
            </div>
        </>
    )
}


export const Profile = () => {
    const {fetchUserMedia} = useDataInfo()
    useEffect(() => {
        fetchUserMedia()
        console.log('media fetched');
        
    }, [])
    return (
        <>
        <ProfileProvider>
            <Content/>
        </ProfileProvider>
        </>
    )
}