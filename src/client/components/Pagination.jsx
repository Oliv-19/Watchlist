import { useState } from "react"

const PagButton = ({direction, changePage}) => {
    const directions = {
        prev: <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m15 19-7-7 7-7"/></svg>,
        next: <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7"/></svg>
    }

    return (
        <button onClick={()=> {changePage(direction)}} type="button" 
            className={`cursor-pointer inline-flex items-center justify-center 
            box-border outline outline-(--color-bg-light) hover:bg-(--color-bg-light) 
            hover:text-(--color-bg)
            w-9 h-9 ${direction == 'prev'? 'rounded-l': 'rounded-r'}`}>
            {directions[direction]}
        </button>
    )
}

export const Pagination = ({length, actualPage, setPageNum}) => {
    const [input, setInput] = useState('')
    const inputChangePage = (e)=> {
        e.preventDefault()
        input <= length ? changePage(input, true) : null
        setInput('')
    }
    const changePage = (dir, isInput = false) => {
        if(dir == 'prev' && actualPage > 1 ){
            setPageNum((prev)=> prev-1)
            window.scrollTo({top: 0, behavior:'smooth'})
        }else if( dir == 'next' && actualPage < length){
            setPageNum((prev)=> prev+1)
            window.scrollTo({top: 0, behavior:'smooth'})
        }else if (isInput) {
            setPageNum((prev) => dir)
            window.scrollTo({top: 0, behavior:'smooth'})
        }
    }
    return (
        <form id="page" className="flex justify-center text-(--color-text)" role="group" onSubmit={inputChangePage}>
            <PagButton direction={'prev'} changePage={changePage}/>
            <input name="page" type="number" placeholder={`${actualPage} of ${length}`} min={1} max={length}
                className="inline-flex text-sm items-center justify-center box-border 
                outline outline-(--color-bg-light) px-3 h-9 w-20 placeholder:text-(--color-text)
                [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none 
                [&::-webkit-inner-spin-button]:appearance-none" value={input} onChange={(e)=> {setInput(e.target.value)}}/>
            <button type="submit" form="page" className="invisible"></button>
            <PagButton direction={'next'} changePage={changePage}/>
        </form>
    )
}
