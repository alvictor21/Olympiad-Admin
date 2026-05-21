import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import LoginPage from './components/Login'
import Dashboard from './components/Dashboard'
import { Routes, Route } from 'react-router-dom'
import FormPendaftaran from './components/Registration'
import PesertaPage from './components/PesertaPage'
import Detailmapel from './components/Detailmapel'
import AdminLayout from './Layout/AdminLayoutTemp'
import './App.css'
import Mapelelajaran from './components/MataPelajaran'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/regist" element={<FormPendaftaran />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard/>} />
        <Route path='/admin/peserta' element={<PesertaPage/>} />
        <Route path="mapel" element={<Mapelelajaran />} />
        <Route path="mapel/:id" element={<Detailmapel />} />
      </Route>

      
    </Routes>
    </>
  )
}

export default App
