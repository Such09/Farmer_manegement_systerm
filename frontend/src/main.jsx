import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify'
import './index.css'
import App from './App.jsx'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Body from './component/Body.jsx'
// import Home_page from './component/Home_page.jsx'
import Profile from './pages/Profile.jsx'
import Contact from './pages/Contact.jsx'
import Help from './pages/Help.jsx'
import Crop from './pages/Crop.jsx'
import Login from './pages/Login.jsx'
import Search from './pages/Search.jsx'
import ScanCrop from './pages/ScanCrop.jsx'
import Fertilizers from './pages/Agri_Product/Fertilizers.jsx'
import Seeds from './pages/Agri_Product/Seeds.jsx'
import AddCrop from './pages/Agri_Product/AddCrop.jsx'
import AdminLogin from './admin/AdminLogin.jsx'
import Home from './admin/Home.jsx'
import Ad_profile from './admin/pages/Ad_profile.jsx'
import UpdateCropRecord from './pages/Agri_Product/UpdateCropRecord.jsx'
import Add_fertilizer from './admin/pages/Add_fertilizer.jsx'
import Add_seeds from './admin/pages/Add_seeds.jsx'
import Add_crop from './admin/pages/Add_crop.jsx'
import Farmer from './admin/pages/Farmer.jsx'
import Content from './admin/Content.jsx'
import Crop_mandi_price from './pages/Crop_mandi_price.jsx'
import Weather_info from './pages/Weather_info.jsx'
import Massages from './admin/pages/Massages.jsx'
import ResponceToMessage from './admin/pages/ResponceToMessage.jsx'
import { Fertilizer_info } from './pages/Agri_Product/Fertilizer_info.jsx'
import { Seeds_info } from './pages/Agri_Product/Seeds_info.jsx'


const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path='/' element={<Login />} />
      <Route path='/admin' element={<AdminLogin />} />

      {/* Farmer */}
      <Route path='/app' element={<App />} >
        {/* <Route path='' element={ <Home_page /> } /> */}
        <Route path='' element={<Body />} />
        <Route path='profile' element={<Profile />} />
        <Route path='contact' element={<Contact />} />
        <Route path='help' element={<Help />} />
        <Route path='crop' element={<Crop />} />
        <Route path='search' element={<Search />} />
        <Route path='scan' element={<ScanCrop />} />
        <Route path='fertilizer' element={<Fertilizers />} />
        <Route path='seed' element={<Seeds />} />
        <Route path='add_crop' element={<AddCrop />} />
        <Route path='update_crop_record' element={<UpdateCropRecord />} />
        <Route path='mandi_price' element={<Crop_mandi_price />} />
        <Route path='weather_info' element={<Weather_info />} />
        <Route path='fertilizerinfo' element={<Fertilizer_info />} />
        <Route path='seedinfo' element={<Seeds_info />} />
      </Route>

      {/* Admin */}
      <Route path='/admin_app' element={<Home />} >
        <Route path='' element={<Content />} />
        <Route path='profile' element={<Ad_profile />} />
        <Route path='add_fertilizer' element={<Add_fertilizer />} />
        <Route path='add_seed' element={<Add_seeds />} />
        <Route path='add_crop' element={<Add_crop />} />
        <Route path='farmers' element={<Farmer />} />
        <Route path='messages' element={<Massages />} />
        <Route path='responce' element={<ResponceToMessage />} />
      </Route>
    </>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />

    <ToastContainer
      position="top-center"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
    // transition={Bounce}
    />

  </StrictMode>,
)
