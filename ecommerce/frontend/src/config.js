const localApiUrl = "http://localhost:9000"
const productionApiUrl = "https://aurel-watches.onrender.com"

export const API_URL = import.meta.env.VITE_API_URL
    || (import.meta.env.PROD ? productionApiUrl : localApiUrl)
