import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import About from './pages/About';

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* Fallback routing for non-existent pages in prototype */}
          <Route path="*" element={
            <div className="pt-32 pb-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
              <h1 className="text-4xl font-bold text-slate-800 mb-4">Coming Soon</h1>
              <p className="text-slate-600">This requested page is not part of the initial prototype.</p>
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
