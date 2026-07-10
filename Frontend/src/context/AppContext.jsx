import { createContext } from 'react'
import { doctors } from '../assets/assets/assets_frontend/assets'

export const AppContext = createContext()

const AppContextProvider = ({ children }) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const currencySymbol = '$'
  const value = {
    doctors,
    currencySymbol,
    backendUrl
  }

  return 
  <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default AppContextProvider
