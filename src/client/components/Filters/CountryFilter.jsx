import { useState } from "react"
import { useDataInfo } from "../DataContext"
import { Dropdown } from "./Dropdown"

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