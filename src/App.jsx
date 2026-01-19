import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { IoTProvider } from './context/IoTContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Product from './pages/Product';
import Controls from './pages/Controls';
import Logs from './pages/Logs';
import About from './pages/About';

function App() {
  return (
    <Router>
      <IoTProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/product" element={<Product />} />
            <Route path="/controls" element={<Controls />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      </IoTProvider>
    </Router>
  );
}

export default App;
