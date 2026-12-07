import { useState } from "react"
import { useFilterMedia } from "../hooks/filterMedia"
import { Dropdown } from "./Dropdown"

export const OrderFilter = ({setFilters}) => {
    const {order, changeOrder} = useFilterMedia()
    const orderOptions = ['first air date', 'name', 'original name', 'popularity', 'vote average', 'vote count']
    const [filtersOrder, setFiltersOrder] = useState(['vote count'])
    const onSelect = (f, order ='desc') => {
        const filter = f.toString().replaceAll(' ', '_')
        setFiltersOrder(f)
        const sortBy =`${filter}.${order}`
        setFilters(prev => ({...prev, sortBy: sortBy}))
    }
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