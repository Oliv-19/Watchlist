import { useState } from "react"
import { Dropdown } from "../Dropdown"
import { useFilterMedia } from "../hooks/filterMedia"

export const OrderFilter = ({setFilters}) => {
    const {order, changeOrder} = useFilterMedia()
    const orderOptions = ['first air date', 'name', 'original name', 'popularity', 'vote average', 'vote count']
    const [filtersOrder, setFiltersOrder] = useState([])
    const onSelect = (f, order ='desc') => {
        const filter = f.toString().replaceAll(' ', '_')
        setFiltersOrder(f)
        const sortBy =`${filter}.${order}`
        console.log(sortBy, order);
        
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