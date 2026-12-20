import { useEffect, useState } from "react";
import { discoverMovies, discoverSeries, getAiringToday, getMedia, getOnAir, search } from "../../services/media";
import { getPerson } from "../../services/people";

export const useData = (payload)=>{
    const type = payload.type
    const query = payload.query
    const filters = payload.filters
    const page = payload.page
    const id = payload.id
    const mediaType = payload.mediaType
    const [data, setData] = useState(null) 
    const [isLoading, setIsLoading] = useState(true)
    useEffect(()=>{ 
            async function fetchData(){
                try{
                    let response = null
                    switch(type ){
                        case 'onAir':
                            let onAir = await getOnAir()
                            let airingToday = await getAiringToday()
                            response = {onAir, airingToday}
                            break
                        case 'media':
                            response = await getMedia(id, mediaType)
                            break
                        case 'person':
                            response = await getPerson(id)
                            break
                        case 'search':
                            response = await search(query, page, mediaType)
                            break
                        case 'discoverSeries':
                            response = await discoverSeries(filters, page)
                            break
                        case 'discoverMovies':
                            response = await discoverMovies(filters, page)
                            break
                    }
                    setData(response)
                }catch (error){
                    console.error('error', error.message)
                }finally {
                    setIsLoading(false)
                }
            }
            fetchData()
            
        },[type, id, query, filters?.sortBy, filters?.genres, filters?.country, page, mediaType])
    return [data, isLoading]
}