import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage'; 

// Jika memakai Expo Go di HP fisik, ganti dengan IPv4 komputer Anda (contoh: http://192.168.1.15:3000/api)
// Jika memakai Android Emulator (AVD), gunakan http://10.0.2.2:3000/api
const BASE_URL = 'http://172.18.7.24:3000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  }, 
});

// Menyisipkan token JWT secara otomatis sebelum request dikirim ke server 
apiClient.interceptors.request.use( 
async (config) => { 
const token = await AsyncStorage.getItem('userToken'); 
if (token) { 
config.headers.Authorization = `Bearer ${token}`; 
} 
return config; 
}, 
(error) => Promise.reject(error) 
); 

export default apiClient;