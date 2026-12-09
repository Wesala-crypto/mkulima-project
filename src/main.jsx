import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import './styles.css';
import App from './App.jsx';
import FarmerSignup from './pages/FarmerSignup.jsx';
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App/>}/>
      <Route path="/farmer-signup" element={<FarmerSignup/>}/>
    </Routes>
  </BrowserRouter>
);