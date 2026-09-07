import axios from 'axios';
import { onResponseError } from '@/shared/api/interceptors/browser';

export const apiClient = axios.create({
	baseURL: '/api',
	withCredentials: true,
});

apiClient.interceptors.response.use(undefined, onResponseError);
