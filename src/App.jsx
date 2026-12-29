import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Landing from './pages/Landing.jsx'
import Intro from './pages/Intro.jsx'

export default function App() {
  const [profile, setProfile] = useState({ name: '', location: '' })

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route
          path="/testing"
          element={<Intro profile={profile} onProfileChange={setProfile} />}
        />
      </Route>
    </Routes>
  )
}
