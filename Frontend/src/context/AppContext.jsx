import { createContext, useState } from "react";
import { doctors } from "../assets/assets/assets_frontend/assets";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const currencySymbol = "$";

  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const value = {
    doctors,
    currencySymbol,
    backendUrl,
    token,
    setToken,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
