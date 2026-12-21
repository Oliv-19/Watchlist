import { Hono } from 'hono'
import { drizzle } from 'drizzle-orm/d1'
import * as schema from '../db/schema'
import { eq, sql } from 'drizzle-orm'
import { dbFormatedResponse, fetchMedia, updateMedia } from './mediaHelpers'
const mediaApi = new Hono()

mediaApi.get('/api/media', async(c)=> {
    const id = await c.req.param('id')
    const db = drizzle(c.env.DB, {schema})
    try{
        const result = await db.select().from(schema.media)
        return c.json(result);
    } catch (error){
        console.error(error.cause);
        return c.json({success:false}, 400)
    }
})

mediaApi.get('/api/media/:mediaType/:id', async(c)=> {
    const id =  c.req.param('id').split('_')[0]
    const mediaType =  c.req.param('mediaType')
    const KV = c.env.CACHE_MEDIA
    const cached = await KV.get(`media_${id}_${mediaType}`, {type: 'json'})
    if(cached){
        console.log('from cache');
        
        return c.json(cached, 200)  
    }
    
    const db = drizzle(c.env.DB, {schema})
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${c.env.TMDB_API_KEY}`
        }
    }
    const user = c.get('user')
    
    try{
        if(mediaType == 'series' || mediaType == 'movie'){
            const result = await db.query.media.findFirst({
                where: eq(schema.media.id, `${id}_${mediaType}`),
                with: { mediaGenres: { with: { genre: { columns: { name:true}}}},
                    userMedia: {
                        where: (userMedia, { eq }) => user && eq(userMedia.userId, user.sub),
                        columns: { userRating: true, userReview:true, status:true}
                    }
                }
            })
            
            if(result) { 
                const columnName = updateMedia(result)
                const userInfo = {
                    saved: result.userMedia[0]? true: false,
                    userRating : result.userMedia[0]?.userRating,
                    userReview : result.userMedia[0]?.userReview,
                    status: result.userMedia[0]?.status
                }
                if(columnName) {
                    console.log('update ', columnName);
                    const media = await fetchMedia(id, options, mediaType)
                    if(!media) return c.json({success: false}, 400)
                    const {mediaObj, response} = media
                    if(columnName == 'fullUpdate'){
                        console.log(columnName);
                        await db.update(schema.media)
                        .set({...mediaObj, updatedAt: new Date(Date.now())})
                        .where(eq(schema.media.id, result.id))
                        return c.json({...response, userInfo : userInfo}, 201)
                    }else if(columnName == 'mediaType'){
                        console.log(columnName);
                        
                        await db.update(schema.media)
                        .set({mediaType: 'series', updatedAt: new Date(Date.now())})
                        .where(eq(schema.media.id, result.id))
                        return c.json({...response, userInfo : userInfo}, 201)
                    }else {
                        await db.update(schema.media)
                        .set({[columnName]: mediaObj[columnName], updatedAt: new Date(Date.now())})
                        .where(eq(schema.media.id, result.id))
                        return c.json({...response, userInfo : userInfo}, 201)
                    }
                } else{
                    console.log('from DB');
                    
                    const response = await dbFormatedResponse(id, options, result, mediaType)
                    await KV.put(`media_${id}_${mediaType}`, JSON.stringify(response), {expirationTtl: 86400})
                    return c.json(response, 200)  
                }
            }else {
                const media = await fetchMedia(id, options, mediaType)
                if(!media) return c.json({success: false}, 400)
                const {mediaObj, genreMedia, response} = media
                if(mediaObj.overview == ''){
                    await KV.put(`media_${id}_${mediaType}`, JSON.stringify(response), {expirationTtl: 86400})
                    return c.json(response, 201)
                } else {
                    mediaObj.createdAt = new Date(Date.now())
                    mediaObj.updatedAt = new Date(Date.now())
                    console.log('creating');
                    
                    await  db.insert(schema.media).values(mediaObj).onConflictDoNothing()
                    if(genreMedia?.length > 0){
                        await db.insert(schema.mediaGenres).values(genreMedia).onConflictDoNothing()
                    }
                    await KV.put(`media_${id}_${mediaType}`, JSON.stringify(response), {expirationTtl: 86400})
                    return c.json(response, 201)
                }
            }
        } else {
            return c.json({success: false, message: 'Media Type Not Found'}, 400)
        }
    } catch (error){
        console.error(error)
        return c.json({success: false}, 400)
    }
})

mediaApi.delete('/api/media/:id', async(c) => {
    const id = await c.req.param('id')
    const db = drizzle(c.env.DB, {schema})
    try{
        const deletedMedia = await db
        .delete(schema.media)
        .where(eq(schema.media.id, id))
        .returning();
        return c.json({success:true, deleted: `id: ${id}`}, 200)
    } catch (error){
        console.error(error.cause);
        return c.json({success:false}, 400)
    }
})

mediaApi.delete('/api/media', async(c) => {
    const db = drizzle(c.env.DB, {schema})
    try{
        const deletedMedia = await db
        .delete(schema.media)
        return c.json({success:true}, 200)
    } catch (error){
        console.error(error.cause);
        return c.json({success:false}, 400)
    }
})

export default mediaApi