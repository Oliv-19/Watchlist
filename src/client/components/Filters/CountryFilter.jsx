import { useState } from "react"
import { useDataInfo } from "../DataContext"
import { Dropdown } from "./Dropdown"
import { useEffect } from "react"

export const CountryFilter = ({onSelect, initFilters}) => {
    const {countries}= useDataInfo()
    const [filtersCountry, setFiltersCountry] = useState(initFilters || [])
    useEffect(() => {
        if(initFilters?.length == 0 && filtersCountry.length > 0){
            setFiltersCountry([])
        }
    }, [initFilters])
    
    return (
        <> 
        <Dropdown options={countries} type="countries" title={'Countries'} 
            setFilters={(f)=> {onSelect(setFiltersCountry, f(), 'country')}} filters={filtersCountry} />
        </>
    )
}