import axios from 'axios';
import { Alert } from 'react-native';

const axiosClient = axios.create({
  baseURL: 'https://api.waifu.im',
  headers: {
    'User-Agent': 'WaifuSearchApp/1.0',
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

axiosClient.interceptors.response.use(
  response => response,
  error => {
    const status = error?.response?.status;

    if (status === 429) {
      Alert.alert(
        'Rate Limit',
        'Terlalu banyak permintaan. Silakan tunggu beberapa saat sebelum mencoba lagi.',
      );
    } else if (status === 403) {
      Alert.alert(
        'Akses Ditolak',
        'Permintaan diblokir oleh server. Pastikan aplikasi memiliki akses yang valid.',
      );
    }

    return Promise.reject(error);
  },
);

export default axiosClient;
