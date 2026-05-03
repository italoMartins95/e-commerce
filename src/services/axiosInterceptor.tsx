import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { STORAGE_KEYS } from "../constants/constants";
import { useMessageState } from "../stores/message/useSnackBarStore";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}`,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    const notIsPaginatedList = !response.config.url?.includes('skip=');
    const notIsCategorysList = !response.config.url?.includes('listCategorys');

    if(notIsPaginatedList && notIsCategorysList) {
      useMessageState.getState().showMessage({
        id: uuidv4(),
        message: response.data.message,
        typeMessage: "success",
        icon: true,
      });
    }   

    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
    }

    useMessageState.getState().showMessage({
      id: uuidv4(),
      message: error.response.data.message,
      typeMessage: "error",
      icon: true,
    });
    return Promise.reject(error);
  }
);

export default axiosInstance;
