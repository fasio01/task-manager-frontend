import axios from 'axios';
import { store } from './redux/store';
import { setClear } from './redux/authSlice';


const API = axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    withCredentials:true
})
console.log(import.meta.env.VITE_API_URL)
API.interceptors.response.use(
    (Response) => Response,
    (error) => {
        if(error.response && error.response.status === 401){
            store.dispatch(setClear())
            window.location.href = "/login"
        }
        return Promise.reject(error)
    }
)

export default API;