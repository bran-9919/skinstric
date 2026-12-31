import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Landing from './pages/Landing.jsx'
import Intro from './pages/Intro.jsx'
import Result from './pages/Result.jsx'
import SelectPlaceholder from './pages/SelectPlaceholder.jsx'
import {
  loadPhaseOneState,
  loadPhaseTwoState,
  savePhaseOneState,
  savePhaseTwoState,
} from './utils/storage.js'

export default function App() {
  const [profile, setProfile] = useState(() => loadPhaseOneState())
  const [analysis, setAnalysis] = useState(() => loadPhaseTwoState())

  useEffect(() => {
    savePhaseOneState(profile)
  }, [profile])

  useEffect(() => {
    savePhaseTwoState(analysis)
  }, [analysis])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route
          path="/testing"
          element={<Intro profile={profile} onProfileChange={setProfile} />}
        />
        <Route
          path="/result"
          element={<Result analysis={analysis} onAnalysisChange={setAnalysis} />}
        />
        <Route path="/select" element={<SelectPlaceholder analysis={analysis} />} />
      </Route>
    </Routes>
  )
}
