import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import PageFade from './PageFade.jsx'

export default function Layout() {
  return (
    <div className="min-h-dvh bg-white text-[#1A1B1C]">
      <Header />
      <PageFade>
        <Outlet />
      </PageFade>
    </div>
  )
}
