import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 

import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import Home from './pages/Home';
import JobDetails from './pages/JobDetails';
import Login from './pages/Login';
import PostJob from './pages/PostJob';
import Register from './pages/Register';
import CategoryPage from './pages/CategoryPage'; 

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-50">
        <Navbar /> 
        
        {/* Main content area taking up available space */}
        <main className="flex-grow pt-24 pb-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/job/:id" element={<JobDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/jobs/:type" element={<CategoryPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;