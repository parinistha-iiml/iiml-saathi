import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import About from './pages/About.jsx'
import Careers from './pages/Careers.jsx'
import Home from './pages/Home.jsx'
import HrConsole from './pages/HrConsole.jsx'
import Maturity from './pages/Maturity.jsx'
import Policy from './pages/Policy.jsx'
import Profile from './pages/Profile.jsx'
import Requests from './pages/Requests.jsx'
import { Benefits, Concern, Housing, Mentorship, Transport } from './pages/Services.jsx'
import { StoreProvider } from './store.jsx'

export default function App() {
  return (
    <StoreProvider>
      {/* HashRouter keeps routing working on any static host (GitHub Pages, Netlify, a plain folder). */}
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="housing" element={<Housing />} />
            <Route path="transport" element={<Transport />} />
            <Route path="concern" element={<Concern />} />
            <Route path="careers" element={<Careers />} />
            <Route path="mentorship" element={<Mentorship />} />
            <Route path="benefits" element={<Benefits />} />
            <Route path="profile" element={<Profile />} />
            <Route path="policy" element={<Policy />} />
            <Route path="requests" element={<Requests />} />
            <Route path="hr" element={<HrConsole />} />
            <Route path="maturity" element={<Maturity />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </StoreProvider>
  )
}
