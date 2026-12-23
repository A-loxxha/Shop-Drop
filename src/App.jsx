import { Route, Routes, useLocation} from "react-router-dom";

import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import { useEffect } from "react";
import Footer from "./components/Footer";
import Browse from "./pages/Browse"
import Categories from "./pages/Categories";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App(){
    return(
        <>
        <ScrollToTop/>
        <NavBar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/browse" element={<Browse/>}/>
          <Route path="/categories" element={<Categories/>}/>
        </Routes>
        <Footer/>
        </>
    )
}