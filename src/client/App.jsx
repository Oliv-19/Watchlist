import Home from './components/Home'
import Media from './components/Media/Media'
import { Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import SearchResults from './components/Search/SearchResults'
import './App.css'
import Person from './components/Person'
import { AuthProvider } from './components/AuthContext'
import { Profile } from './components/Profile/Profile'
import { useEffect } from 'react'
import ErrorPage from './components/ErrorPage'
import { LoadingWatchList } from './components/Loading'
import { DataProvider } from './components/DataContext'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
      window.scrollTo(0, 0);
  }, [pathname])
  return (
  <div className="w-full h-screen text-base m-0 p-0">
    <AuthProvider>
      <DataProvider>
        <Nav />
        <Routes>
          <Route path="/" element={<Home/>} errorElement={<ErrorPage />}/>
          <Route path="/loading" element={<LoadingWatchList />} errorElement={<LoadingWatchList />}/>
          <Route path="/media/:type/:id" element={<Media />}  errorElement={<ErrorPage />}/>
          <Route path="/search/:query" element={<SearchResults type={'search'}/>} errorElement={<ErrorPage />}/>
          <Route path="/series" element={<SearchResults type={'series'} />} errorElement={<ErrorPage />}/>
          <Route path="/movies" element={<SearchResults type={'movies'}/>} errorElement={<ErrorPage />}/>
          <Route path="/actor/:id" element={<Person />} errorElement={<ErrorPage />}/>
          <Route path="/author/:id" element={<Person />} errorElement={<ErrorPage />}/>
          <Route path="/profile" element={<Profile />} errorElement={<ErrorPage />}/>
        </Routes>
      </DataProvider>
    </AuthProvider>
  </div>
);
}

export default App
