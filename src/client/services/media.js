const baseUrl = '/api/media'

export const getMedia = async(id, mediaType) => {
  try{
    const dbData = await fetch(`${baseUrl}/${mediaType}/${id}`)
    const data = await dbData.json()

    return data
  } catch {
    return null
  }
}

export const getOnAir = async() => {
  try{
      const onAir = await fetch(`/api/onAir`)
      const data = await onAir.json()

      return data
  } catch {
    return null
  }
}

export const getAiringToday = async () => {
  try{
      const airingToday = await fetch(`/api/today`)
      const airingTodayData = await airingToday.json()

      return airingTodayData
  } catch {
    return null
  }
}

export const search = async(query, page, mediaType) => {
  try{
    const search = await fetch(`/api/search/${mediaType}/${query}/${page}`)
    const data = await search.json()
    
    return data
  } catch {
    return null
  }
}

export const discoverSeries = async(filters, page) => {
  const {sortBy, genres , country} = filters
  
  try{
    const search = await fetch(`/api/discoverSeries?${sortBy && `sortBy=${sortBy}`}${genres && `&genres=${genres}`}${country&& `&country=${country}`}${page && `&page=${page}`}`)
    const data = await search.json()
    
    return data
  } catch {
    return null
  }
}


export const discoverMovies = async(filters, page) => {
  const {sortBy, genres , country} = filters
  
  try{
    const search = await fetch(`/api/discoverMovies?${sortBy && `sortBy=${sortBy}`}${genres && `&genres=${genres}`}${country&& `&country=${country}`}${page && `&page=${page}`}`)
    const data = await search.json()
    
    return data
  } catch {
    return null
  }
}