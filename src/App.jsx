import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import BlogDetails from './pages/BlogDetails'
import ProtectedRoute from './components/ProtectedRoute'
import CreateBlog from './pages/CreateBlog'
import EditBlog from './pages/EditBlog'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/blog/:id' element={<BlogDetails/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/create' element={<ProtectedRoute> <CreateBlog /> 
        </ProtectedRoute>} />
        <Route path='/edit/:id' element={<ProtectedRoute> <EditBlog /> 
        </ProtectedRoute>} />
         <Route path='/dashboard' element={<ProtectedRoute> <Dashboard /> 
        </ProtectedRoute>} />
      </Routes>
    </>
  )
}

export default App
