import { useState } from "react"
import { Icon } from "../Icons"

const Checkbox = ({option, checked, filters = [], setChecked, setFilters}) => {
    const clickHandler= (e)=> {
        let f = filters
        if(e.target.checked){
            f= [...filters ,e.target.value]
        }else{
            f=  filters.length > 0 ? filters.filter(f => f !== e.target.value) : []
        }
        setFilters(() => f) 
        setChecked(prev => !prev) 
       
    }
    const value = option == 'watchlist'? 'saved': (option.code || option.name || option)
    return (
        <>
        <input  type='checkbox' name={option || option.name} id={option || option.name} checked={checked} onChange={clickHandler}
            value={value}
            className={`appearance-none w-4 h-4 border-2 border-(--color-bg-light) cursor-pointer 
                peer checked:bg-(--color-bg-light) shrink-0 
                hover:bg-(--color-bg-light)/50 `}
            />
        <Icon title={'check'} style={` w-4 peer-checked:fill-(--color-bg) fill-transparent peer-hover:fill-white absolute z-2`}/>
        <p className="first-letter:uppercase lowercase font-medium ">
            {option.name || option}
        </p>
        </>
    )
}

const Radio = ({option, checked, setChecked, setFilters}) => {
    const clickHandler= (e)=> { 
        setFilters(e.target.checked ? [e.target.value] : []) 
        setChecked(prev => !prev) 
        
    }
    return (
        <>
        <input  type={'radio'} name={'order'} id={option} defaultChecked={checked}
            onClick={clickHandler} value={option}
            className={`appearance-none w-4 h-4 border-2 border-(--color-bg-light) cursor-pointer 
                shrink-0 rounded-4xl hover:bg-(--color-bg-light)/50 
                checked:border-5 checked:bg-(--color-bg)`}
            />
        <p className="first-letter:uppercase lowercase font-medium ">
            {option}
        </p>
        </>
    )
}

const Option = ({option, filters, setFilters, title})=> {
    const [checkedCheckbox, setCheckedCheckbox]= useState(filters?.includes(option == 'watchlist'? 'saved': 
        ( option.code || option)) ? true : false )
    const [checkedRadio, setCheckedRadio]= useState(filters?.[0] == option ? true : false)
    return (
        <>
        <div className="h-fit py-1 w-full cursor-pointer px-5 hover:bg-(--color-focus)">
            <label className="flex w-full h-full justify-start gap-2 items-center
                cursor-pointer relative">
                    {(title == 'Order'|| title == 'Type') ? <>
                        <Radio option={option} checked={checkedRadio} setChecked={setCheckedRadio} 
                            setFilters={setFilters} />
                    </> : <>
                        <Checkbox option={option} checked={checkedCheckbox}
                            setChecked={setCheckedCheckbox} setFilters={setFilters} filters={filters}/>
                    </>}
            </label>
        </div>
        </>
    )
}

const Sort = ({ order, changeOrder}) => {
    const onClick = (e) =>{
        changeOrder(e.target.name)
    }
    return (
        <>
            <button name="desc" className={`first-letter:uppercase w-full h-10 cursor-pointer flex 
                border-b-2 mx-2 gap-2 border-(--color-bg-light) items-center justify-center rounded-lg
                ${order == 'desc' ? 'bg-(--color-bg-light) text-(--color-bg)' : 'text-white bg-transparent'}`}
                onClick={onClick}>
                    Desc
                    <Icon title={'desc'} style={`w-5 ${order == 'desc' ? 'fill-(--color-bg)': 'fill-white'}`}/>
                    
            </button>
            <button name="asc" className={`first-letter:uppercase w-full h-10 cursor-pointer flex 
                border-b-2 mx-2 gap-2 border-(--color-bg-light) items-center justify-center rounded-lg
                ${order == 'asc' ? 'bg-(--color-bg-light) text-(--color-bg)' : 'text-white bg-transparent'}`}
                onClick={onClick}>
                    Asc
                    <Icon title={'asc'} style={`w-5 ${order == 'asc' ? 'fill-(--color-bg)': 'fill-white'}`}/>
                    
            </button>
        </>
    )
}

const Options = ({options, setOpenDropdown, filters, setFilters, title, changeOrder, order}) =>{
    
    return (
        <>
            <div 
                onMouseEnter={()=>{setOpenDropdown(true)}}  
                onMouseLeave={()=>{setOpenDropdown(false)}}
                className="text-(--color-text) py-2 bg-(--color-bg-2) h-fit max-h-100 absolute z-3 flex 
                flex-col w-fit min-w-40 max-w-50 rounded   
                overflow-y-auto overflow-x-hidden
                [&::-webkit-scrollbar]:w-2
                [&::-webkit-scrollbar-track]:rounded-full
                [&::-webkit-scrollbar-thumb]:rounded-full
                dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                dark:[&::-webkit-scrollbar-thumb]:bg-neutral-400">
                <div className={`h-fit w-full ${title == 'Order' ? 'flex' : 'hidden'} font-medium mb-2`}>
                    <Sort order={order} changeOrder={changeOrder}/>
                </div>
                {options.map((opt)=> <Option key={opt.code || opt.id || opt} 
                    option={opt} filters={filters} title={title}
                    setFilters={setFilters}/>)}
            </div>
        </>
    )
}

const DropdownBtn = ({onClick, title, disabled, selectedFilters}) => {
    
    return (
        <>
        <button 
            disabled={disabled}
            onMouseOver={()=>{onClick(true)}}
            onClick={()=>{onClick(prev =>!prev)}}
            onMouseLeave={()=>{onClick(false)}}
            className="w-fit h-10 text-(--color-text) hover:text-purple-500 flex flex-row items-center 
            justify-center gap-1.5 mx-2 cursor-pointer font-medium">
            <Icon title={title} style={'w-4 fill-(--color-text)'}/>
            
            <span className={`${((title != 'Order' && title != 'Type' )&& selectedFilters > 0) ? 'flex' : 'hidden'} 
                bg-purple-500/75 w-4 h-5 flex items-center justify-center rounded-4xl text-[0.9rem]`}>
                {selectedFilters}
            </span>
            
            {title}
            <Icon title={'dropdown'} style={`w-4 fill-(--color-text) `}/> 
        </button>
        </>
    )
}
export const Dropdown = ({disabled, title, options, filters, setFilters, changeOrder, order})=> {
    const [openDropdown, setOpenDropdown] = useState(false)
    
    return (
        <>
            <div className="">
                <div onClick={()=>{setOpenDropdown(false)}} className={`${openDropdown? 'block md:hidden': 'hidden'} 
                    z-2  fixed inset-0 bg-black/50 transition-opacity` }/>
                <DropdownBtn disabled={disabled} selectedFilters={filters?.length}
                    title={title} onClick={setOpenDropdown} />
                {openDropdown && <Options title={title} filters={filters} setFilters={setFilters} 
                    options={options} changeOrder={changeOrder} order={order}
                    setOpenDropdown={setOpenDropdown}/>}
            </div>
        </>
    )
}