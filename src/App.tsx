import MainImage from './components/mainImage'
import Footer from './components/footer'
import { Pages } from './consts'
import { useState } from 'react'
import WhereWeSellPage from './pages/whereWeSell'
import WhatsNewPage from './pages/whatsNew'
import AboutPage from './pages/about'
import ContactUsPage from './pages/contactUs'
import RecipesPage from './pages/recipes'
import './App.css'
import AppHeader from './components/appHeader'

const App = () => {
  const [currentPage, setCurrentPage] = useState(Pages.WHERE_WE_SELL
  );

  return (
    <>
      <AppHeader setCurrentPage={setCurrentPage} >
        <div className="app-body" style={{ background: "rgb(95, 149, 98)" }}>
          <div>
            <div className="main-image-container">
              <MainImage />
            </div>

            {currentPage === Pages.WHERE_WE_SELL && (
              <WhereWeSellPage />
            )}
            {currentPage === Pages.WHATS_NEW && (
              <WhatsNewPage />
            )}
            {currentPage === Pages.ABOUT && (
              <AboutPage />
            )}
            {currentPage === Pages.CONTACT_US && (
              <ContactUsPage />
            )}
            {currentPage === Pages.RECIPES && (
              <RecipesPage />
            )}
          </div>

          <Footer />
        </div>
      </AppHeader >
    </>
  )
}

export default App
