import { Outlet, useLocation } from 'react-router-dom'
import { BANGKOK_SPECIAL_PATH, isBangkokPath } from '../data/editorial/bangkokSeries.js'
import { Header } from './Header'
import { Footer } from './Footer'

function getPageTheme(pathname) {
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/cities')) return 'cities'
  if (pathname.startsWith('/exhibitions')) return 'exhibitions'
  if (pathname.startsWith('/about')) return 'about'
  return 'default'
}

export function Layout() {
  const { pathname } = useLocation()
  const theme = getPageTheme(pathname)
  const isExhibitionsIndex = pathname === '/exhibitions'
  const isExhibitionDetail = /^\/exhibitions\/[^/]+$/.test(pathname)
  const isCityDetail = /^\/cities\/[^/]+$/.test(pathname)
  const isCattelanArticle = pathname === '/spaces/neue-nationalgalerie'
  const isInstitutionDetail = /^\/spaces\/[^/]+$/.test(pathname) && !isCattelanArticle
  const isJournalIndex = pathname === '/journal'
  const isBangkok = isBangkokPath(pathname)
  const isBangkokSpecial = (pathname.replace(/\/$/, '') || '/') === BANGKOK_SPECIAL_PATH

  return (
    <div
      className={[
        'site-shell',
        `site-shell--${theme}`,
        'min-h-svh',
        isExhibitionsIndex && 'site-shell--exhibitions-index',
        isExhibitionDetail && 'site-shell--exhibition-detail',
        isCityDetail && 'site-shell--city-detail',
        isInstitutionDetail && 'site-shell--institution-detail',
        isCattelanArticle && 'site-shell--cattelan-article',
        isJournalIndex && !isBangkok && 'site-shell--journal-index',
        isBangkok && 'site-shell--bangkok',
        isBangkokSpecial && 'site-shell--bangkok-special',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Header />
      {/* Do not use flex-1 on main — it clips long pages (e.g. About) below the viewport */}
      <main className="site-main w-full pt-[72px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
