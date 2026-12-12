const localApiUrl = "http://localhost:9000"
const productionApiUrl = "https://aurel-watches.onrender.com"

export const API_URL = import.meta.env.VITE_API_URL
    || (import.meta.env.PROD ? productionApiUrl : localApiUrl)

export const imageUrl = (image) => {
    if (!image) return ""
    return /^https?:\/\//i.test(image) ? image : `${API_URL}/uploads/${image}`
}
