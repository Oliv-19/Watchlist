import { drizzle } from "drizzle-orm/d1"
import { Hono } from "hono"
import * as schema from '../db/schema'
import { auth } from "../middlewares/auth"
import { and, eq } from "drizzle-orm"

const userApi = new Hono()

userApi.get('/api/user/media', auth, async(c)=> {
    const db = drizzle(c.env.DB, {schema})
    const user = c.get('user')
    
    if(user){
        try{
            const result = await db.query.userMedia.findMany({
                where: eq(schema.userMedia.userId, user.sub),
                with: {
                    media: {
                        columns:{id:true, title:true, posterPath:true, originCountry: true, releaseDate: true, rating: true, mediaType: true},
                        with: {
                            mediaGenres: {
                                with:{genre:{
                                    columns:{name:true}
                                    }
                                }
                            }
                        }
                    }
                }
            })
            if(result){
                console.log('found');
                
                const formattedResult = result
                .map(item => ({
                    ...item,
                    mediaGenres: null,
                    media: {
                        ...item.media,
                        genres: item.media?.mediaGenres?.filter(mg=> mg?.genre?.name).map(mg => mg.genre.name)
                    }
                }))
                console.log(formattedResult);
                
                return c.json(formattedResult, 200)

            }
            return c.json({success: false, message: 'No media found'}, 400)
        } catch (error) {
            console.error(error);
            
            return c.json({success: false}, 400)
        }
    }
    
})

userApi.get('/api/user/media/ids', auth, async(c)=> {
    const db = drizzle(c.env.DB, {schema})
    const user = c.get('user')
    
    
    try{
        const result = await db.query.userMedia.findMany({
            where: eq(schema.userMedia.userId, user.sub)
        })
    
        return c.json(result, 200)
    } catch (error) {
        console.error(error);
        
        return c.json({success: false}, 400)
    }
})


userApi.get('/api/user/media/:id', auth, async(c)=> {
    const id = await c.req.param('id')
    console.log(id);
    const KV = c.env.CACHE_MEDIA
    const cached = await KV.get(`media_${id}`, {type: 'json'})
    console.log(cached?.userInfo);
    
    const db = drizzle(c.env.DB, {schema})
    const user = c.get('user')
    
    try{
        const result = await db
        .insert(schema.userMedia)
        .values({
            mediaId: id,
            userId: user.sub
        })
        if(cached) {
            await KV.put(`media_${id}`, JSON.stringify({...cached, userInfo: { saved: true, userRating: null, userReview: null, status: 'saved' }}), {expirationTtl: 86400})
        }
        return c.json({success: true}, 201)
    } catch (error) {
        console.error(error);
        
        return c.json({success: false}, 400)
    }
})


userApi.put('/api/user/media/:id', auth, async(c)=> {
    const body = await c.req.json()
    const KV = c.env.CACHE_MEDIA
    const cached = await KV.get(`media_${body.id}`, {type: 'json'})
    const db = drizzle(c.env.DB, {schema})
    const user = c.get('user')
    
    try{
        const [response] = await db.update(schema.userMedia)
        .set({userRating: body.rating, userReview: body.review, status:body.status})
        .where(and(
            eq(schema.userMedia.mediaId, body.id),
            eq(schema.userMedia.userId, user.sub),
        ))
        .returning()
        if(cached) {
            await KV.put(`media_${body.id}`, JSON.stringify({...cached, userInfo: { saved: true, userRating: body.rating, userReview: body.review, status:body.status}}), {expirationTtl: 86400})
        }
        return c.json({success: true}, 201)
    } catch (error) {
        console.error(error);
        
        return c.json({success: false}, 400)
    }
})

userApi.delete('/api/user/media', async(c)=> {
    const db = drizzle(c.env.DB, {schema})
    const user = c.get('user')
    try{
        const result = await db
        .delete(schema.userMedia)
        .where(eq(schema.userMedia.userId, user.sub))
        return c.json({success:true}, 200)
    } catch (error){
        console.error(error.cause);
        return c.json({success:false}, 400)
    }
})
userApi.get('/api/user/media/remove/:id', auth, async(c)=> {
    const id = await c.req.param('id')
    const user = c.get('user')
    const db = drizzle(c.env.DB, {schema})
    const KV = c.env.CACHE_MEDIA
    const cached = await KV.get(`media_${id}`, {type: 'json'})
    
    try{
        if(id && user){
            const result = await db
            .delete(schema.userMedia)
            .where(and(
                eq(schema.userMedia.userId, user.sub), 
                eq(schema.userMedia.mediaId, id)
            ))
            .returning();
            if(cached) {
                await KV.put(`media_${id}`, JSON.stringify({...cached, userInfo: { saved: false}}), {expirationTtl: 86400})
            }
            return c.json({success:true, deleted: `id: ${id}`}, 200)

        }
        return c.json({success:false, message: 'No media id or User found'}, 400)
    } catch (error){
        console.error(error);
        return c.json({success:false}, 400)
    }
})

export default userApi