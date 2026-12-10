import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import './styles.css';
import App from './App.jsx';
import {AuthProvider} from './auth.jsx';
import FarmerSignup from './pages/FarmerSignup.jsx';
import BuyerSignup from './pages/BuyerSignup.jsx';
import Login from './pages/Login.jsx';
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/" element={<App/>}/>
        <Route path="/farmer-signup" element={<FarmerSignup/>}/>
        <Route path="/signup" element={<BuyerSignup/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);
