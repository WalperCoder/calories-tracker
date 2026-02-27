import axios from "axios";

const axiosApi = axios.create({
    baseURL: 'https://many-pages-82cae-default-rtdb.firebaseio.com/'
});

export default axiosApi;