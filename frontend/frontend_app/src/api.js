import axios from "axios"
import { jwtDecode } from "jwt-decode"


//==================================================
// BASE_URL for the backend is Django url
// export const BASE_URL = import.meta.env.VITE_BASE_URL
export const BASE_URL = "http://127.0.0.1:8000"


//==================================================
const api = axios.create({
    baseURL: BASE_URL
})


//==================================================
// Intercepting our APIs request with the access token
// Adding access token to requests we make
// Not every request requires us to add access token
api.interceptors.request.use(

  (config) => {
    const token = localStorage.getItem("access")
        
    if (token) {
      const decoded = jwtDecode(token)
      const expiry_date = decoded.exp
      const current_time = Date.now() / 1000

      // If the token has not yet expired
      if(expiry_date > current_time){
        config.headers.Authorization = `Bearer ${token}`
      }
    }

    return config;
  },

  (error) => {
    return Promise.reject(error)
  }
)


export default api



