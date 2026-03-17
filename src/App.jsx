import React, { Children, useEffect, useState } from 'react'
import {Button} from "@/components/ui/button"
import { BrowserRouter, Route, Routes ,Navigate} from 'react-router-dom'
import Auth from "./pages/auth"
import Profile from './pages/profile'
import Chat from './pages/chat'
import { useAppStore } from './store'
import { apiClient } from './lib/api-client'
import { GET_USER_INFO } from './utils/constants'

const PrivateRoute =({children}) => {
  const {userInfo } =useAppStore()
  const isAuthenticated =  !!userInfo
  return isAuthenticated ? children:<Navigate to="/auth"/>
}
const AuthRoute =({children})=>{
  const {userInfo } =useAppStore()
  const isAuthenticated = !!userInfo
  return isAuthenticated ? <Navigate to="/chat"/> :  children
}

const App = () => {
  const {userInfo,setUserInfo} = useAppStore()

  const [loading,setLoading] = useState(true)

  useEffect(()=>{
    console.log("app.jsx useEffect is called")
    const getUserData =async()=>{
      try{
        console.log("before calling GET_USER_INFO")
        const response =  await apiClient.get(GET_USER_INFO ,{
          withCredentials:true 
        })
       
        // console.log(response)
        if(response.status ===200 && response.data.id){
          setUserInfo(response.data)  
        }
        else{
          setUserInfo(undefined)
        }
        console.log(response) 
      }catch(error){
        console.log(error)
      }
      finally{
        setLoading(false)
      }
      
    }

    if(!userInfo){
      console.log("getUserData is called")
      getUserData()
    }

  },[userInfo,setUserInfo])


  if(loading){
    return( 
    <h1>Loading...</h1>)
  }



  return (
    <BrowserRouter>
    <Routes>
      <Route path="/auth" element=
      {<AuthRoute> 
        <Auth/>
      </AuthRoute>}/>

      <Route path="/chat" element=
      {<PrivateRoute>
        <Chat/>
      </PrivateRoute>}/> 
      
      <Route path="/profile" element=
      {
        <PrivateRoute>
          <Profile/>
        </PrivateRoute>
      }/>

      <Route path= "*" element={<Navigate to="/auth"/>}/>
    </Routes>
    </BrowserRouter>

  )
}

export default App