import { Navbar } from '@material-tailwind/react'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import { CarouselDefault } from './pages/Corusel'
import Products from './pages/Products'
import Moreinfo from './pages/MoreInfo'
import { FooterWithSocialLinks } from './pages/Footer'

const App = () => {
  return (
    <div className='bg-white dark:bg-black dark:text-white'>
      <Routes>
        <Route path='/' element={<Layout/>}>
        <Route path='/' element={<Products/>}/>
        <Route path='/more/:id' element={<Moreinfo/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App