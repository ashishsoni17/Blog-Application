import { useState, useEffect } from 'react'
import './App.css'
import { useDispatch} from 'react-redux'
import authService from "./appwrite/auth.js"
import {login, logout} from "./store/authSlice.js"
import { Footer, Header } from './components/index.js'
import { Outlet } from 'react-router-dom'

function App() {
  
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
    .then((userData) => {
      if (userData) {
        dispatch(login(userData));
      } else {
        dispatch(logout())
      }
    })
    .finally(() => setLoading(false))
  }, [dispatch]) 
  
  return !loading ? (
    <div className='min-h-screen flex flex-col bg-off-white font-sans text-charcoal'>
        <Header />
        <main className='flex-1'>
          <Outlet />
        </main>
        <Footer />
      </div>
  ) : <h1>Loading App...</h1>;
}

export default App