import { useState } from "react"
import { Icon } from "./Icons"
import { useProfileData } from "./Profile/ProfileContext"

const Checkbox = ({option, checked, filters, setChecked, setFilters, type}) => {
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
    return (
        <>
        <input  type='checkbox' name={option} id={option} checked={checked} onChange={clickHandler}
            value={option == 'watchlist'? 'saved': (type == 'countries' ? option.code : option)}
            className={`appearance-none w-4 h-4 border-2 border-(--color-bg-light) cursor-pointer 
                peer checked:bg-(--color-bg-light) shrink-0 
                hover:bg-(--color-bg-light)/50 `}
            />
        <Icon title={'check'} style={` w-4 peer-checked:fill-(--color-bg) fill-transparent peer-hover:fill-white absolute z-2`}/>
        <p className="first-letter:uppercase lowercase font-medium ">
            {type == 'countries' ? option.name : option}
        </p>
        </>
    )
}

const Radio = ({option, checked, setChecked, setFilters}) => {
    const clickHandler= (e)=> {
        console.log(e.target.checked, checked);
        
        setFilters(checked ? [e.target.value] : []) 
        setChecked(prev => !prev) 
        
    }
    return (
        <>
        <input  type={'radio'} name={'order'} id={option} defaultChecked={checked}
            onClick={clickHandler} value={option}
            className={`appearance-none w-4 h-4 border-2 border-(--color-bg-light) cursor-pointer 
                shrink-0 rounded-4xl hover:bg-(--color-bg-light)/50 
                ${checked && 'checked:border-5 checked:bg-(--color-bg)'}`}
            />
        <p className="first-letter:uppercase lowercase font-medium ">
            {option}
        </p>
        </>
    )
}

const Option = ({type, option, filters, setFilters, inputType = 'checkbox'})=> {
    const [checked, setChecked]= useState(filters.includes(option == 'watchlist'? 'saved': 
        (type == 'countries' ? option.code : option)) ? true : false )
    return (
        <>
        <div className="h-fit py-1 w-full cursor-pointer px-5 hover:bg-(--color-focus)">
            <label className="flex w-full h-full justify-start gap-2 items-center
                cursor-pointer relative">
                    {inputType == 'checkbox' ? <>
                        <Checkbox option={option} checked={checked} type={type} setChecked={setChecked} 
                            setFilters={setFilters} filters={filters}/>
                    </> : <>
                        <Radio option={option} checked={checked} setChecked={setChecked} setFilters={setFilters} />
                    </>}
            </label>
        </div>
        </>
    )
}

const Sort = ({type}) => {
    const {changeOrder} = useProfileData()
    return (
        <>
        <div className={`h-fit w-full ${type == 'order' ? 'flex' : 'hidden'} font-medium `}>
            <button className="first-letter:uppercase text-white w-full h-10 cursor-pointer flex 
                border-b-2 mx-2 gap-2 border-(--color-bg-light) items-center justify-center"
                onClick={() => {changeOrder('desc')}}>
                    Desc
                    <Icon title={'desc'} style={'w-5 fill-white'}/>
                    
            </button>
            <button className="first-letter:uppercase text-white w-full h-10 cursor-pointer flex 
                border-b-2 mx-2 gap-2 border-(--color-bg-light) items-center justify-center"
                onClick={() => {changeOrder('asc')}}>
                    Asc
                    <Icon title={'asc'} style={'w-5 fill-white'}/>
                    
            </button>
        </div>
        </>
    )
}

const Options = ({options, setOpenDropdown, filters, setFilters, type, inputType}) =>{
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
                <Sort type={type}/>
                {options.map((opt)=> <Option type={type} key={type == 'countries' ? opt.code : opt} 
                    option={opt} filters={filters}
                    setFilters={setFilters} inputType={inputType}/>)}
            </div>
        </>
    )
}
export const Dropdown = ({type= 'status',disabled, title, options, filters, setFilters, inputType})=> {
    const [openDropdown, setOpenDropdown] = useState(false)
    
    return (
        <>
            <div className="">
                <div onClick={()=>{setOpenDropdown(false)}} 
                    className={`${openDropdown? 'block md:hidden': 'hidden'} z-2  fixed inset-0 bg-black/50 transition-opacity` }/>
                <button 
                    disabled={disabled}
                    onMouseOver={()=>{setOpenDropdown(true)}}
                    onTouchStart={()=>{setOpenDropdown(prev =>!prev)}}
                    onClick={()=>{setOpenDropdown(prev =>!prev)}}
                    onMouseLeave={()=>{setOpenDropdown(false)}}
                    className="w-fit h-10 text-(--color-text) hover:text-purple-500 flex flex-row items-center 
                    justify-center gap-1.5 mx-2 cursor-pointer font-medium">
                    <Icon title={type == 'status'? 'filter': type} style={'w-4 fill-(--color-text)'}/>
                   
                    <span className={`${(type != 'order' && filters.length > 0) ? 'flex' : 'hidden'} 
                        bg-purple-500/75 w-4 h-5 flex items-center justify-center rounded-4xl text-[0.9rem]`}>
                        {filters.length}
                    </span>
                    
                    {title}
                    <Icon title={'dropdown'} style={`w-4 fill-(--color-text) `}/> 
                </button>
                {openDropdown && <Options type={type} filters={filters} setFilters={setFilters} 
                    options={options} 
                    setOpenDropdown={setOpenDropdown} inputType={inputType}/>}
            </div>
        </>
    )
}