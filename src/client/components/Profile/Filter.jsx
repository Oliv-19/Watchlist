import { useProfileData } from "./ProfileContext"
import { Dropdown } from "../Filters/Dropdown"
import { CountryFilter } from "../Filters/CountryFilter"
import { GenreFilter } from "../Filters/GenreFilter"
export const Filter = ()=> {
    const {filtersStatus, setFiltersStatus, setFiltersGenre, setFiltersCountry, filtersOrder, setFiltersOrder, 
        changeOrder, order, statusOptions, orderOptions} = useProfileData()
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
            <div className="w-full md:w-[85%] flex items-center justify-center lg:justify-end gap-x-5
                md:gap-8 lg:py-2 flex-wrap">
                <CountryFilter onSelect={filter} initFilters={JSON.parse(sessionStorage.getItem('filters_country'))} />
                <GenreFilter onSelect={filter} initFilters={JSON.parse(sessionStorage.getItem('filters_genre'))} />
                <Dropdown options={statusOptions} title={'Status'}
                    filters={filtersStatus} setFilters={setFiltersStatus} />
                <Dropdown options={orderOptions} title={'Order'} type="order" changeOrder={changeOrder}
                    filters={filtersOrder} setFilters={setFiltersOrder} inputType={'radio'} order={order}
                    />
            </div>

        </>
    )
}
