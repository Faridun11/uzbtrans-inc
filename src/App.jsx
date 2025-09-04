import { Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollTop/ScrollTop';
import Home from './pages/Home/Home';
import AboutUs from './pages/AboutUs/AboutUs';
import Driver from "./pages/Driver/Driver";
import Careers from './pages/Careers/Careers';
import ContactUs from './pages/ContactUs/ContactUs';
import './App.scss';

function App() {
  return (
    <>
      <HelmetProvider>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/aboutus' element={<AboutUs />} />
          <Route path='/driver' element={<Driver />} />
          <Route path='/freightquote' element={<Careers />} />
          <Route path='/contactus' element={<ContactUs />} />
        </Routes>
        <Footer />
      </HelmetProvider >
    </>
  );
}

export default App;
