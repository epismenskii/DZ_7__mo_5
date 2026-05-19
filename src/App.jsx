import { Routes, Route } from "react-router";
import './App.css'
import MainPage from "./pages/MainPage/MainPage";
import AddAdressPage from "./pages/AddAdressPage/AddAdressPage";
import AddDescriptionPage from "./pages/AddDescriptionPage/AddDescriptionPage";
import ViewApartPage from "./pages/ViewApartPage/ViewApartPage";

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<MainPage/>}/>
        <Route path="add_apart_address" element={<AddAdressPage/>}/>
        <Route path="add_description_apart" element={<AddDescriptionPage/>}/>
        <Route path="view_apart" element={<ViewApartPage/>}/>
        <Route path="*" element={<MainPage/>}/>
      </Routes>
    </>
  )
}

export default App
