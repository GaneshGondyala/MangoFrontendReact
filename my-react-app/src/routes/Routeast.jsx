import React from 'react'
import {BrowserRouter as Router,  Routes, Route} from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'  // Add this import
import Products from './Products'
import Second from './Second'
import Third from './Third'
import ProductDetails from './ProductDetails'
import Weather from '../WeatherForecast'
import Navbar from '../Navbar'
import NormalForm from '../NormalForm'
import HookForm from '../HookForm'
import Login from '../Login'
import Register from '../Register'
import { ProtectedRoute } from './ProtectedRoute'
function RouteAst() {
  return (
    <AuthProvider>  {/* Wrap everything here */}
      <Router>
        <Navbar />   
        <Routes>
          <Route path='/product/:productId' element={<ProductDetails />} />
          <Route path='/products' element={<ProtectedRoute>
              <Products/>
            </ProtectedRoute>}/>
          <Route path='/second' element={<Second/>}/>
          <Route path='/third' element={<Third/>}/>
          <Route path='/weather' element={<Weather/>}/>
          <Route path='/form' element={<NormalForm/>}/>
          <Route path='/hookform' element={<HookForm/>}/>
          <Route path ='/login' element={<Login/>}/>
          <Route path ='/register' element={<Register/>}/>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default RouteAst