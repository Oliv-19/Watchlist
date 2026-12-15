import { Hono } from 'hono'
import mediaApi from './api/media'
import genresApi from './api/genres'
import peopleApi from './api/people'
import authApi from './api/auth'
import { searchMedia } from './api/mediaHelpers'
import todayApi from './api/airingToday'
import userApi from './api/user'
const app = new Hono()

app.route('/', authApi)
app.route('/', mediaApi)
app.route('/', genresApi)
app.route('/', peopleApi)
app.route('/', todayApi)
app.route('/', userApi)

app.get('/api/search/:mediaType/:query/:page', async(c)=> {
    const query = c.req.param('query')
    const page = c.req.param('page')
    const mediaType = c.req.param('mediaType')
    
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${c.env.TMDB_API_KEY}`
        }
    }
    try{
        const result = await searchMedia(query, page, options, mediaType)
        return c.json(result, 200)
    } catch (error){
        console.error(error);
        return c.json({success:false}, 400)
    }
})

export default {
    fetch: app.fetch,
    async scheduled(event, env, ctx) {
    }
};