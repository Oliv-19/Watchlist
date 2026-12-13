import { useState } from "react"
import { useFilterMedia } from "../hooks/filterMedia"
import { Dropdown } from "./Dropdown"
import { useEffect } from "react"

export const OrderFilter = ({setFilters, isCleared}) => {
    const {order, changeOrder} = useFilterMedia()
    const orderOptions = ['first air date', 'name', 'original name', 'popularity', 'vote average', 'vote count']
    const [filtersOrder, setFiltersOrder] = useState(['vote count'])
    const onSelect = (f, order ='desc') => {
        const filter = f.toString().replaceAll(' ', '_')
        setFiltersOrder(f)
        const sortBy =`${filter}.${order}`
        setFilters(prev => ({...prev, sortBy: sortBy}))
    }
    useEffect(() => {
        if( isCleared){
            setFiltersOrder(['vote count'])
        }
    }, [ isCleared])
    return (
        <> 
        <Dropdown options={orderOptions} type="order" title={'Order'} 
            setFilters={onSelect} filters={filtersOrder} changeOrder={(newOrder) => {
                onSelect(filtersOrder, newOrder)
                changeOrder(newOrder)
            }} order={order}/>
        </>
    )
}