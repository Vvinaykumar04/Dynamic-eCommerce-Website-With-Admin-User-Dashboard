import { Routes, Route, Navigate } from 'react-router-dom';


import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import AddProducts from './pages/AddProducts';





function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/admin/login" replace />} />
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/dashboard" element={ <ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
            {/* <Route path='/admin/profile' element={<Profile />}></Route> */}
            <Route path="/admin/products" element={ <Products />} />
            <Route path="/admin/products/add" element={<AddProducts />} />
        </Routes>
    );
}

export default App;