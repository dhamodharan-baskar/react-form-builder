import { Routes, Route, Navigate } from 'react-router-dom'
import { Container } from '@mui/material'
import NavBar from './components/NavBar.jsx'
import CreateForm from './page/CreateForm.jsx'
import FormBuilder from './page/FormBuilder.jsx'

export default function App() {
  return (
    <div className="app-shell">
      <NavBar />
      <Container maxWidth="lg" className="app-content">
        <Routes>
          <Route path="/" element={<Navigate to="/create-form" replace />} />
          <Route path="/create-form" element={<CreateForm />} />
          <Route path="/form-builder" element={<FormBuilder />} />
        </Routes>
      </Container>
    </div>
  )
}
