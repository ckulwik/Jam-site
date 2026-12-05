import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
<<<<<<< Updated upstream

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
=======
import links from "./pages/links.tsx"
import jammWithUs from "./pages/jammWithUs.tsx"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="links" element={links()} />
        <Route path="jammwithus" element={jammWithUs()} />
      </Routes>
    </BrowserRouter>
>>>>>>> Stashed changes
  </StrictMode>,
)
