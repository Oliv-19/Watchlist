import { useProfileData } from "./ProfileContext"
import { Dropdown } from "../Filters/Dropdown"
import { CountryFilter } from "../Filters/CountryFilter"
import { GenreFilter } from "../Filters/GenreFilter"
export const Filter = ()=> {
    const {filtersStatus, setFiltersStatus, setFiltersGenre, setFiltersCountry, filtersOrder, setFiltersOrder, 
        changeOrder, order, statusOptions, orderOptions, clearFilters, filtersGenre, filtersCountry,
        mediaType, setMediaType, mediaTypeOptions} = useProfileData()
    const filter = (setter, filters, type) =>{
        if(type == 'country'){
            setFiltersCountry(filters)
            setter(filters)
        } else if (type == 'genres'){
            const fg = filters.map((f)=>f.name)
            setFiltersGenre(fg)
            setter(fg)
        }  
    }
    return (
        <>
            <div className="w-full md:w-[85%] flex items-center  sm:justify-center lg:justify-end sm:gap-x-5
                md:gap-8 lg:py-2 flex-wrap justify-evenly gap-x-3">
                <CountryFilter onSelect={filter} initFilters={filtersCountry} />
                <GenreFilter onSelect={filter} initFilters={filtersGenre} />
                <Dropdown options={statusOptions} title={'Status'}
                    filters={filtersStatus} setFilters={setFiltersStatus} />
                <Dropdown options={mediaTypeOptions} title={'Type'}
                filters={mediaType} setFilters={setMediaType} />
                <Dropdown options={orderOptions} title={'Order'} type="order" changeOrder={changeOrder}
                    filters={filtersOrder} setFilters={setFiltersOrder} inputType={'radio'} order={order}
                    />
                    
                <button onClick={clearFilters} className="text-white font-medium bg-purple-500/40 py-1 px-2 rounded-xl">
                    Clear all
                </button>
            </div>

        </>
    )
}
