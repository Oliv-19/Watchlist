
export const fetchAiringToday = async(options) => {
    const todayStr = new Date().toISOString().split('T')[0]

    const url = `https://api.themoviedb.org/3/discover/tv?language=en-US&sort_by=vote_count.desc&air_date.gte=${todayStr}&air_date.lte=${todayStr}&page=1&without_genres=10763,10767,10766`
    const today = await fetch(url, options)

    const resToday = await today.json() 
    const airingTodayObj = resToday.results
        .map((item)=> ({
            id: item.id,
            name : item.name,
            backdropPath : item.backdrop_path,
            mediaType:'series'
        }))
    return airingTodayObj
}

export const fetchOnAir= async(options)=> {
    const url = 'https://api.themoviedb.org/3/trending/tv/week?language=en-US'
    const urlMovies = 'https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1'
    const onAir = await fetch(url, options)
    const onAirMovies = await fetch(urlMovies, options)
    const data = await onAir.json()
    const dataMovies = await onAirMovies.json()

    const onAirObj = data.results.map((item)=> ({
        id: item.id,
        name : item.name,
        posterPath : item.poster_path,
        mediaType:'series'
    }))
    const onAirMoviesObj = dataMovies.results.map((item)=> ({
        id: item.id,
        name : item.title,
        posterPath : item.poster_path,
        mediaType:'movie'
    }))
    return [...onAirObj, ...onAirMoviesObj] 
}