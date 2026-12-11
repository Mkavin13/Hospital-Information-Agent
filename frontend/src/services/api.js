import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim() || (import.meta.env.DEV ? 'http://localhost:8081/api' : '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 45000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(config => {
  if (!API_BASE_URL) throw new Error('VITE_API_BASE_URL is not configured.');
  return config;
});

export const getDoctors = async () => {
  const response = await apiClient.get('/doctors');
  return response.data;
};

export const searchDoctors = async (keyword) => {
  const response = await apiClient.get(`/doctors/search?keyword=${encodeURIComponent(keyword)}`);
  return response.data;
};

export const getDoctorsByDepartment = async (deptName) => {
  const response = await apiClient.get(`/doctors/department/${encodeURIComponent(deptName)}`);
  return response.data;
};

export const getDepartments = async () => {
  const response = await apiClient.get('/departments');
  return response.data;
};

export const getDepartmentById = async (id) => {
  const response = await apiClient.get(`/departments/${id}`);
  return response.data;
};

export const getFaqs = async () => {
  const response = await apiClient.get('/faqs');
  return response.data;
};

export const searchFaqs = async (keyword) => {
  const response = await apiClient.get(`/faqs/search?keyword=${encodeURIComponent(keyword)}`);
  return response.data;
};

export const getContact = async () => {
  const response = await apiClient.get('/contact');
  return response.data;
};

export const sendChatMessage = async (message) => {
  const response = await apiClient.post('/chat', { message });
  if (typeof response.data?.answer !== 'string' || !response.data.answer.trim()) {
    throw new Error('Invalid chatbot response from backend.');
  }
  return response.data;
};

export default {
  getDoctors,
  searchDoctors,
  getDoctorsByDepartment,
  getDepartments,
  getDepartmentById,
  getFaqs,
  searchFaqs,
  getContact,
  sendChatMessage,
};
