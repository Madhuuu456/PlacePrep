import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import './index.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="*" element={<p>This page will be built in a later phase.</p>} />
      </Route>
    </Routes>
  </BrowserRouter>
)
