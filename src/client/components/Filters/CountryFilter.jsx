import { useState } from "react"
import { Dropdown } from "../Dropdown"
import { useDataInfo } from "../DataContext"

export const CountryFilter = ({onSelect}) => {
    const {countries}= useDataInfo()
    const [filtersCountry, setFiltersCountry] = useState([])
    return (
        <> 
        <Dropdown options={countries} type="countries" title={'Countries'} 
            setFilters={(f)=> {onSelect(setFiltersCountry, f(), 'country')}} filters={filtersCountry} />
        </>
    )
}