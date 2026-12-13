export const fetchMedia = async (id, options) => {
    try {
        const fetchedData = await fetch(`https://api.themoviedb.org/3/tv/${id}?append_to_response=credits&language=en-US`, options)
        const similarMedia = await fetch(`https://api.themoviedb.org/3/tv/${id}/recommendations?language=en-US&page=1`, options)       
        const body = await fetchedData.json()
        const media = await similarMedia.json()
        const images = await fetch(`https://api.themoviedb.org/3/tv/${id}/images`, options)       
        const imagesObj = await images.json()
        
        if(Object.hasOwn(body, 'success') && !body.success ) return null
        const mediaObj = {
        id: `${body.id}_series`,
        mediaType: 'series',
        backdropPath : body.backdrop_path,
        creators: body.created_by,
        title: body.name,
        runtime: null,
        originalTitle: body.original_name,
        posterPath:  body.poster_path,
        overview:  body.overview || '',
        rating:  body.vote_average,
        seasons: body.number_of_seasons,
        episodes: body.number_of_episodes,
        episodeRunTime: body.episode_run_time,
        releaseDate: body.first_air_date,
        finishedDate: body.last_air_date,
        originCountry: body.origin_country[0],
        inProduction: body.in_production,
        status: body.status,
        cast: body.credits.cast.slice(0, 20).map((p) => ({
            id: p.id,
            name: p.original_name,
            profilePath: p.profile_path,
            order: p.order,
            character: p.character

            })),
        }
        
        const genreMedia = body.genres.map((genre) => ({
            mediaId: mediaObj.id,
            genreId: Number(genre.id)
        }))
        
        const response = await apiFormatedResponse(mediaObj, body.genres, media, imagesObj)
        
        return {mediaObj, genreMedia, response}
    } catch (error) {
        console.error(error);
        
        return null
    }
}

export const fetchMovie = async (id, options) => {
    try {
        const fetchedData = await fetch(`https://api.themoviedb.org/3/tv/${id}?append_to_response=credits&language=en-US`, options)
        const similarMedia = await fetch(`https://api.themoviedb.org/3/tv/${id}/recommendations?language=en-US&page=1`, options)       
        const body = await fetchedData.json()
        const media = await similarMedia.json()
        const images = await fetch(`https://api.themoviedb.org/3/tv/${id}/images`, options)       
        const imagesObj = await images.json()
        
        if(Object.hasOwn(body, 'success') && !body.success ) return null
        const mediaObj = {
        id: Number(body.id),
        backdropPath : body.backdrop_path,
        creators: body.created_by,
        title: body.name,
        originalTitle: body.original_name,
        posterPath:  body.poster_path,
        overview:  body.overview || '',
        rating:  body.vote_average,
        seasons: body.number_of_seasons,
        episodes: body.number_of_episodes,
        episodeRunTime: body.episode_run_time,
        releaseDate: body.first_air_date,
        finishedDate: body.last_air_date,
        originCountry: body.origin_country[0],
        inProduction: body.in_production,
        status: body.status,
        cast: body.credits.cast.slice(0, 20).map((p) => ({
            id: p.id,
            name: p.original_name,
            profilePath: p.profile_path,
            order: p.order,
            character: p.character

            })),
        }
        
        const genreMedia = body.genres.map((genre) => ({
            mediaId: mediaObj.id,
            genreId: Number(genre.id)
        }))
        
        const response = await apiFormatedResponse(mediaObj, body.genres, media, imagesObj)
        
        return {mediaObj, genreMedia, response}
    } catch (error) {
        console.error(error);
        
        return null
    }
}

export const dbFormatedResponse = async (id, options, data) => {
    const similar = await fetch(`https://api.themoviedb.org/3/tv/${id}/recommendations?language=en-US&page=1`, options)       
    const similarMedia = await similar.json()
    const credits = await fetch(`https://api.themoviedb.org/3/tv/${id}/credits?language=en-US`, options)       
    const {cast} = await credits.json()
    const images = await fetch(`https://api.themoviedb.org/3/tv/${id}/images`, options)       
    const imagesObj = await images.json()
    

    const response = {
        ...data,
        genres: data.mediaGenres.map((g) => g.genre.name),
        cast: cast.map((p) => ({
            id: p.id,
            name: p.original_name,
            profilePath: p.profile_path,
            order: p.order,
            character: p.character

        })),
        similar: similarMedia.results.map((s) => ({
            id: s.id,
            title: s.name,
            posterPath: s.poster_path
        })),
        userInfo :  {
            saved: data.userMedia[0]? true: false,
            userRating : data.userMedia[0]?.userRating,
            userReview : data.userMedia[0]?.userReview,
            status: data.userMedia[0]?.status,
        },
        images: imagesObj,
        userMedia: undefined,
        mediaGenres: undefined,
        peopleMedia: undefined,
        characters: undefined
    }
    return response
}

export const apiFormatedResponse = async (data, genres, similarMedia, images) => {
    const response = {
        ...data,
        genres: genres.map((g) => g.name),
        similar: similarMedia.results.map((s) => ({
            id: s.id,
            title: s.name,
            posterPath: s.poster_path
        })),
        userInfo :  {
            saved: false
        },
        images: images,
        mediaGenres: undefined,
        peopleMedia: undefined,
        characters: undefined
    }
    return response
}

export const updateMedia = (data) => {
    const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000)
    const lastUpdated = data.updatedAt ? new Date(data.updatedAt).getTime() : 0
    
    if(Object.hasOwn(data, 'originCountry') && data.originCountry === 'origin_country') {
        return 'originCountry'
    }else if(data.mediaType == null) {
        return 'mediaType'
    }else if(data.releaseDate == null) {
        return 'releaseDate'
    }else if(data.inProduction == null) {
        return 'inProduction'
    }else if ((data.inProduction == true || data.inProduction == '1.0' )&& lastUpdated < sevenDaysAgo) {
        return 'fullUpdate'
    }else if(data.status == null) {
        return 'status'
    }else {
        return null
    }
}

export const searchMedia= async(query, page, options)=> {
    const result = await fetch(`https://api.themoviedb.org/3/search/tv?query=${query}&include_adult=false&language=en-US&page=${page}`, options)
    const data = await result.json()
    const search = {
        data: data.results.map((item)=> ({
                id: item.id,
                name : item.name,
                posterPath : item.poster_path
            })),
        totalPages:data.total_pages
    }
    
    return search
}

export const discoverMedia= async(type= 'series',options, filters = {})=> {
    const {page = 1, sortBy = 'first_air_date.desc', genres , country} = filters
    
    const urlSeries = `https://api.themoviedb.org/3/discover/tv?language=en-US&include_adult=false&include_null_first_air_dates=false&page=${page}&sort_by=${sortBy}${genres ? `&with_genres=${genres?.replaceAll(',', '|')}`: ''}${country ? `&with_origin_country=${country?.replaceAll(',', '|')}`:''} `
    const urlMovies = `https://api.themoviedb.org/3/discover/movie?language=en-US&include_video=false&include_adult=false&include_null_first_air_dates=false&page=${page}&sort_by=${sortBy}${genres ? `&with_genres=${genres?.replaceAll(',', '|')}`: ''}${country ? `&with_origin_country=${country?.replaceAll(',', '|')}`:''} `
    
    const result = await fetch(type== 'series' ? urlSeries : urlMovies, options)
    const data = await result.json()
    
    return data
}