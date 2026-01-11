
import Home from "./Components/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import img from "./assets/images/avataaars.svg";
import img1 from './assets/images/poert1.png';
import img2 from './assets/images/port2.png';
import img3 from './assets/images/port3.png';

import About from "./Components/About/About";
import Portfolio from "./Components/Portfolio/Portfolio";
import Contact from "./Components/Contact/Contact";

import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
      index: true, element: (<Home img={img} />),
  },
  {
  path: "/home", element: (<Home img={img} />),
  },
  {
    path: "/about", element: (<About />),
  },
  {
    path: "/portfolio", element: (<Portfolio  img1={img1}  img2={img2}  img3={img3}/>),
  },
  {
    path: "/contact", element: (<Contact />),
  },
]);

export default function App() {
  return (
    <>
    <RouterProvider router={router} />
    
    </>
  )
}

