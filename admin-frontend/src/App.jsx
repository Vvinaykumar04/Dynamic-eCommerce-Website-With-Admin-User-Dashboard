import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';



function Dashboard() {
  return <h1>Admin Dashboard</h1>;
}


function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={ <ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
            {/* <Route path='/admin/profile' element={<Profile />}></Route> */}
        </Routes>
    );
}

export default App;