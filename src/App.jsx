import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Landing from './pages/Landing.jsx'
import Intro from './pages/Intro.jsx'
import ResultPlaceholder from './pages/ResultPlaceholder.jsx'
import { loadPhaseOneState, savePhaseOneState } from './utils/storage.js'

export default function App() {
  const [profile, setProfile] = useState(() => loadPhaseOneState())

  useEffect(() => {
    savePhaseOneState(profile)
  }, [profile])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route
          path="/testing"
          element={<Intro profile={profile} onProfileChange={setProfile} />}
        />
        <Route path="/result" element={<ResultPlaceholder />} />
      </Route>
    </Routes>
  )
}
