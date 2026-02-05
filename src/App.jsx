import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Home from './Home.jsx';
import Input from './InputForm.jsx';
import Analytics from './Analytics.jsx';
import About from './About.jsx';
import './index.css'

export default function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/input" element={<Input />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path='/About' element={<About/>} />
        </Routes>
      </div>
    </Router>
  );
}