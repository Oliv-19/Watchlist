import { useState } from "react"
import { Account } from "./Account"
import Search from "./Search/Search"
import { Link } from "react-router-dom"
import { Icon } from "./Icons"
import { useEffect } from "react"
import { checkLoggedIn, logout } from "../services/user"
import { useAuth } from "./AuthContext"

function Menu(){
  const {setOpenMenu, openMenu, userLogout} = useAuth()
  const onClose = ()=> {setOpenMenu(false)}
  return (
    <>
      <div className={`overflow-hidden 
      ${!openMenu && 'pointer-events-none' } absolute 
      top-0 z-5 right-0  h-full w-full flex`}>
        <div onClick={onClose} className={`fixed ${openMenu && 'bg-black/50'} inset-0`} />
        <div className={`fixed justify-start w-50 h-full left-full p-5 
            bg-(--color-bg) rounded-l-2xl text-slate-200 flex flex-col items-start
            transition-all duration-300 ease-in-out gap-4 
            ${openMenu ? '-translate-x-50' :'translate-x-0'}
            `}>
              <button onClick={onClose}>X</button>
          <button className="cursor-pointer flex w-full gap-2"  onClick={userLogout}>
            <Icon title={'logout'} style={'fill-(--color-bg-light) w-6 sm:w-8 '} />  
            Log Out
          </button>
          <Link onClick={onClose} to={'/profile'} className="flex w-full gap-2">
            <Icon title={'watchList'} style={'fill-(--color-bg-light) w-6 sm:w-8 '} /> 
            Watchlist
          </Link>
          <Link onClick={onClose} to={'/series'} className="flex w-full gap-2">
            <Icon title={'series'} style={'fill-(--color-bg-light) w-6 sm:w-8 '} /> 
            Series
          </Link>
          <Link onClick={onClose} to={'/movies'} className="flex w-full gap-2">
            <Icon title={'movie'} style={'fill-(--color-bg-light) w-6 sm:w-8 '} /> 
            Movies
          </Link>
        </div> 

    </div>
    </>
  )
}
function Nav() {
  const {user, setOpenMenu, userLogout, setIsOpen} = useAuth()
  const openMenuModal = ()=> {
    setOpenMenu(true)
  }
  return (
    <nav className="flex justify-evenly md:justify-start gap-2 w-full p-1 sm:p-3 items-center bg-white h-16 xl:px-20">
        <Link to={`/`} className="flex items-center md:w-fit md:min-w-40 ">
          <Icon title={'tv'}  style={'fill-(--color-bg) w-8 sm:w-10'}/>
          <h1 className=" hidden sm:block text-(--color-bg) sm:font-bold sm:text-2xl sm:mt-2 focus:outline-none">
            Watch List
          </h1>
        </Link>
        <div className="text-[1rem] hidden sm:flex  justify-start px-2 items-end gap-5 h-full w-30
          font-medium text-(--color-bg) lg:mr-30 ">
          <Link to={`/series`} className="flex gap-2 items-center" >
            <Icon title={'series'} style={'fill-(--color-bg) w-5.5'} />
            Series
          </Link>
          <Link to={`/movies`} className="flex gap-2 items-center">
            <Icon title={'movie'} style={'fill-(--color-bg) w-5.5'} />
            Movies
          </Link>

        </div>

        <div className="md:w-160 xl:w-200 flex items-center justify-center ">
          <Search/>
        </div>

        {user ? (
          <>
          <div className="md:w-160 flex justify-end sm:gap-5 items-center h-full">
            <Link to={'/profile'} className="hidden sm:block ">
              <Icon title={'watchList'} style={'fill-(--color-bg) w-6 sm:w-8 '} /> 
            </Link>
            <button className="hidden sm:block cursor-pointer [grid-area:1/5/2/6]"  
              onClick={userLogout}>
                <Icon title={'logout'} style={'fill-(--color-bg) w-6 sm:w-8 '} />  
            </button>
            <div className="block sm:hidden h-full">
              <button className="cursor-pointer  h-full"  
                onClick={openMenuModal}>
                  <Icon title={'menu'} style={'fill-(--color-bg) w-6 sm:w-8 '} />  
              </button>
              <Menu />

            </div>

          </div>
          </>
        ): (
          <>
            <button className="cursor-pointer [grid-area:1/4/2/5]"  onClick={() => {setIsOpen(true)}}>
              <Icon title={'login'} style={'fill-(--color-bg) w-8 '} /> 
            </button>
            <Account />
          </>
        )
        }
    </nav>
  )
}

export default Nav