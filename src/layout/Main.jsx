import { Outlet } from "react-router-dom";
import Navbar from "../components/Nevbar";
import Footer from "../components/Footer";



const Main = () => {
  return (
    <div className="font-sans antialiased  tetx-black  ">
      <Navbar/>

      <Outlet></Outlet>

      <Footer/>
    </div>
  );
};

export default Main;
