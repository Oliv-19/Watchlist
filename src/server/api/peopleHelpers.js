
export const getPerson = async(id, options) => {
    const person = await fetch(`https://api.themoviedb.org/3/person/${id}?language=en-US&append_to_response=movie_credits%2Ctv_credits`, options) 
    const data = await person.json()
    const updates = {
        id: data.id,
        name: data.name,
        originalName: data.original_name,
        profilePath: data.profile_path,
        knownFor: data.known_for_department,
        biography: data.biography,
        alsoKnownAs: data.also_known_as.slice(0, 3),
        birthday: data.birthday,
        birthplace: data.place_of_birth,
        media: data.tv_credits.cast,
        movies: data.movie_credits.cast
    } 
    return updates
}

export const responseFormat = async (data, id, options) => {
    const personSeries = await fetch(`https://api.themoviedb.org/3/person/${id}/tv_credits`, options)
    const personMovies = await fetch(`https://api.themoviedb.org/3/person/${id}/movie_credits`, options)
    const resSeries = await personSeries.json()
    const resMovies = await personMovies.json()
    
    return {
        ...data,
        media: resSeries.cast,
        movies: resMovies.cast,
        createdAt: undefined,
        updatedAt: undefined,
    }
}