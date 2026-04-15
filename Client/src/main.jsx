import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthContext from './Component/context/AuthContext.jsx'
import UserContext from './Component/context/UserContext.jsx'
import ListingContext from './Component/context/ListingContext.jsx'
import BookingContext from './Component/context/BookingContext.jsx'
import { BrowserRouter } from "react-router-dom";
createRoot(document.getElementById('root')).render(
  <StrictMode>
 
    <AuthContext>
      <ListingContext>
        <UserContext>
          <BookingContext>
            <App />
          </BookingContext>
        </UserContext>
      </ListingContext>
    </AuthContext>
 
</StrictMode>
)
