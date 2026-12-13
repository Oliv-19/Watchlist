import { Hono } from "hono"
import { fetchAiringToday, fetchOnAir } from "./onAirHelper"
import { discoverMedia } from "./mediaHelpers"

const todayApi = new Hono()
todayApi.get('/api/today', async(c)=> {
    const KV = c.env.AIRING_TODAY
    const cached = await KV.get('airing_today', {type: 'json'})

    if(cached){
        return c.json(cached)
        
    }
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${c.env.TMDB_API_KEY}`
        }
    }
    try{
        console.log('Empty table');
        const airingToday = await fetchAiringToday(options, KV)
        await KV.put('airing_today', JSON.stringify(airingToday), {expirationTtl: 86400})
        return c.json(airingToday, 200)

    } catch (error){
        console.error(error)
        return c.json({success:false}, 400)
    }
})


todayApi.get('/api/onAir', async(c)=> {
    const KV = c.env.ON_AIR
    const cached = await KV.get('on_air', {type: 'json'})

    if(cached){
        return c.json(cached)
        
    }
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${c.env.TMDB_API_KEY}`
        }
    }
    try{
        console.log('Empty table');
        const onAir = await fetchOnAir(options)
        await KV.put('on_air', JSON.stringify(onAir), {expirationTtl: 604800})
        return c.json(onAir, 200)
        
    } catch (error){
        console.error(error.cause);
        return c.json({success:false}, 400)
    }
})
todayApi.get('/api/discoverSeries', async(c)=> {
    const filters = c.req.query()
    
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${c.env.TMDB_API_KEY}`
        }
    }
    if(filters){
        try{
            const media = await discoverMedia('series', options, filters)
            return c.json(media, 200)
            
        } catch (error){
            console.error(error);
            return c.json({success:false}, 400)
        }

    }
})

todayApi.get('/api/discoverMovies', async(c)=> {
    const filters = c.req.query()
    
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${c.env.TMDB_API_KEY}`
        }
    }
    if(filters){
        try{
            const media = await discoverMedia('movies',options, filters)
            console.log(media);
            
            return c.json(media, 200)
            
        } catch (error){
            console.error(error);
            return c.json({success:false}, 400)
        }

    }
})

export default todayApi