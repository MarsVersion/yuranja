import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DocumentMeta } from './components/DocumentMeta'
import { Layout } from './components/Layout'
import { PlausibleAnalytics } from './components/PlausibleAnalytics'
import { HomePage } from './pages/HomePage'
import { CityGuidePage } from './pages/CityGuidePage'
import { CityDetailPage } from './pages/CityDetailPage'
import { InstitutionPage } from './pages/InstitutionPage'
import { ExhibitionsPage } from './pages/ExhibitionsPage'
import { ExhibitionDetailPage } from './pages/ExhibitionDetailPage'
import { AboutPage } from './pages/AboutPage'
import { EditorialBoardPage } from './pages/EditorialBoardPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'
import { ContactPage } from './pages/ContactPage'
import {
  AESF_DIGITAL_SAFARI_ARTICLE_PATH,
  AesfDigitalSafariArticle,
} from './pages/AesfDigitalSafariArticle'
import {
  NEUE_NATIONALGALERIE_ARTICLE_PATH,
  NeueNationalgalerieArticle,
} from './pages/NeueNationalgalerieArticle'
import { PEOPLE_PATH, PeoplePage } from './pages/PeoplePage'
import {
  THOMAS_ELLER_PAGE_PATH,
  THOMAS_ELLER_VENICE_CONVERSATION_PATH,
  ThomasEllerPage,
} from './pages/ThomasEllerPage'
import { ThomasEllerVeniceConversation } from './pages/ThomasEllerVeniceConversation'
import {
  SOYOUNG_YOON_ARTICLE_PATH,
  SoyoungYoonArticle,
} from './pages/SoyoungYoonArticle'
import {
  HELLO_90_ARTICLE_PATH,
  Hello90Article,
} from './pages/Hello90Article'
import {
  THE_MEASURE_OF_AN_ERROR_ARTICLE_PATH,
  TheMeasureOfAnErrorArticle,
} from './pages/TheMeasureOfAnErrorArticle'
import {
  WHOSE_HOME_IS_IT_ARTICLE_PATH,
  WhoseHomeIsItArticle,
} from './pages/WhoseHomeIsItArticle'
import {
  TAKING_TIME_TO_LISTEN_ARTICLE_PATH,
  TakingTimeToListenArticle,
} from './pages/TakingTimeToListenArticle'
import { JOURNAL_PATH, JournalPage } from './pages/JournalPage'
import { BANGKOK_SPECIAL_PAGE_PATH, BangkokSpecialPage } from './pages/BangkokSpecialPage'
import {
  ANGELS_AND_MARA_ARTICLE_PATH,
  ANOTHER_BIENNALE_ARTICLE_PATH,
  AnotherBiennaleArticle,
  AngelsAndMaraArticle,
  BANGKOK_JEWELS_ARTICLE_PATH,
  BangkokJewelsArticle,
  SACRED_MOUNTAIN_ARTICLE_PATH,
  SacredMountainArticle,
} from './pages/BangkokArticles'
import {
  SPIRIT_WORLD_THEGALLERY_ARTICLE_PATH,
  SpiritWorldThegalleryArticle,
} from './pages/SpiritWorldThegalleryArticle'
import {
  WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_ARTICLE_PATH,
  WhenSundayMuseumLeavesTheScreenArticle,
} from './pages/WhenSundayMuseumLeavesTheScreenArticle'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={routerBasename || undefined}>
      <DocumentMeta />
      <PlausibleAnalytics />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="cities/:slug" element={<CityDetailPage />} />
          <Route path="cities" element={<CityGuidePage />} />
          <Route path="exhibitions" element={<ExhibitionsPage />} />
          <Route path="exhibitions/:slug" element={<ExhibitionDetailPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="about/editorial-board" element={<EditorialBoardPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path={JOURNAL_PATH.slice(1)} element={<JournalPage />} />
          <Route path={BANGKOK_SPECIAL_PAGE_PATH.slice(1)} element={<BangkokSpecialPage />} />
          <Route path={ANOTHER_BIENNALE_ARTICLE_PATH.slice(1)} element={<AnotherBiennaleArticle />} />
          <Route path={ANGELS_AND_MARA_ARTICLE_PATH.slice(1)} element={<AngelsAndMaraArticle />} />
          <Route path={BANGKOK_JEWELS_ARTICLE_PATH.slice(1)} element={<BangkokJewelsArticle />} />
          <Route path={SACRED_MOUNTAIN_ARTICLE_PATH.slice(1)} element={<SacredMountainArticle />} />
          <Route
            path={SPIRIT_WORLD_THEGALLERY_ARTICLE_PATH.slice(1)}
            element={<SpiritWorldThegalleryArticle />}
          />
          <Route
            path={WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_ARTICLE_PATH.slice(1)}
            element={<WhenSundayMuseumLeavesTheScreenArticle />}
          />
          <Route
            path={TAKING_TIME_TO_LISTEN_ARTICLE_PATH.slice(1)}
            element={<TakingTimeToListenArticle />}
          />
          <Route path={SOYOUNG_YOON_ARTICLE_PATH.slice(1)} element={<SoyoungYoonArticle />} />
          <Route
            path={THE_MEASURE_OF_AN_ERROR_ARTICLE_PATH.slice(1)}
            element={<TheMeasureOfAnErrorArticle />}
          />
          <Route path={HELLO_90_ARTICLE_PATH.slice(1)} element={<Hello90Article />} />
          <Route
            path={WHOSE_HOME_IS_IT_ARTICLE_PATH.slice(1)}
            element={<WhoseHomeIsItArticle />}
          />
          <Route
            path={AESF_DIGITAL_SAFARI_ARTICLE_PATH.slice(1)}
            element={<AesfDigitalSafariArticle />}
          />
          <Route
            path="soyoung-yoon-whitney-isp"
            element={<Navigate to={SOYOUNG_YOON_ARTICLE_PATH} replace />}
          />
          <Route
            path={NEUE_NATIONALGALERIE_ARTICLE_PATH.slice(1)}
            element={<NeueNationalgalerieArticle />}
          />
          <Route path={PEOPLE_PATH.slice(1)} element={<PeoplePage />} />
          <Route path={THOMAS_ELLER_PAGE_PATH.slice(1)} element={<ThomasEllerPage />} />
          <Route
            path={THOMAS_ELLER_VENICE_CONVERSATION_PATH.slice(1)}
            element={<ThomasEllerVeniceConversation />}
          />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="spaces/:slug" element={<InstitutionPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
