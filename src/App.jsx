import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import FormPage from './pages/FormPage'
import SummaryPage from './pages/SummaryPage'
import Layout from './layout/Layout'

function App() {
  return (
    <BrowserRouter basename='/Form_Handling'>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<FormPage />} />
          <Route path="/summary" element={<SummaryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
