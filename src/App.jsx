import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import React from 'react'
import Layout from './componant/Layout/Layout'
import Home from './componant/Home/Home';
import Login from './componant/Login/Login';
import Register from './componant/Register/Register';

export default function App() {

	let Routes = createBrowserRouter([
    {path:"/", element:<Layout/>,children:[
      {index:true,element:<Home/>},
      {path:"login",element:<Login/>},
      {path:"register",element:<Register/>},

    ]}
])


  return (
    <RouterProvider router={Routes}/>
  )
}


