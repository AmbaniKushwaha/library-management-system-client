import React from 'react'
import { Routes , Route, Navigate} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProtectedRoutes from './shared/ProtectedRoutes'
import AdminLayout from './admin/AdminLayout'
import AdminDashboardPage from './admin/AdminDashboardPage'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>

      {/* protected routes */}
      <Route element={<ProtectedRoutes allowedRole="admin"/>}>
      <Route path='/admin' element={<AdminLayout/>}>
      <Route index element={<Navigate to="/admin/dashboard" replace/>}/>
      <Route path="/admin/dashboard" element={<AdminDashboardPage/>}/>
      </Route>
      </Route>
    </Routes>
  )
}

export default App
