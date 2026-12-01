import { Dropdown } from "../Dropdown"
import { useProfileData } from "./ProfileContext"
import { useDataInfo } from "../DataContext"

export const Filter = ()=> {
    const {genres, countries}= useDataInfo()
    const {filtersStatus, setFiltersStatus, filtersGenre, setFiltersGenre, filtersCountry, 
        setFiltersCountry, filtersOrder, setFiltersOrder, changeOrder, order} = useProfileData()
    const options = ['watchlist', 'finished', 'dropped']
    const orderOptions = ['a-z', 'release date', 'audience rating', 'rating']
    
    return (
        <>
            <div className="w-full md:w-[85%] flex items-center justify-center lg:justify-end gap-x-5
                md:gap-8 lg:py-2 flex-wrap">
                <Dropdown options={countries} type="countries" title={'Countries'} filters={filtersCountry}
                    setFilters={setFiltersCountry} />
                <Dropdown options={genres} type="genre" title={'Genres'} filters={filtersGenre}
                    setFilters={setFiltersGenre} />
                <Dropdown options={options} title={'Status'}
                    filters={filtersStatus} setFilters={setFiltersStatus} 
                    />
                <Dropdown options={orderOptions} title={'Order'} type="order" changeOrder={changeOrder}
                    filters={filtersOrder} setFilters={setFiltersOrder} inputType={'radio'} order={order}
                    />
            </div>

        </>
    )
}
