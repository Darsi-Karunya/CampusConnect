import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AddEvent from "./pages/AddEvent";
import MyRegistrations from "./pages/MyRegistrations";
import PageNotFound from "./pages/PageNotFound";
import Navbar from "./components/Navbar";
import CherryTree from "./components/CherryTree";
import "bootstrap/dist/css/bootstrap.min.css";

function App(){
  return(
    <>
      <CherryTree/>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/add-event" element={<AddEvent/>} />
          <Route path="/my-registrations" element={<MyRegistrations/>} />
          <Route path="*" element={<PageNotFound/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
