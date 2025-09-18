import axios from "axios";

const API_BASE = "http://localhost:4000/api"; // Change if backend runs elsewhere

export const incrementCounter = async () => {
  const res = await axios.post(`${API_BASE}/counter/increment`);
  return res.data;
};

export const getCounter = async () => {
  const res = await axios.get(`${API_BASE}/counter/main_hall`);
  return res.data;
};

export const triggerSOS = async () => {
  const res = await axios.post(`${API_BASE}/sos`);
  return res.data;
};

export const submitBooking = async (bookingData) => {
  const res = await axios.post(`${API_BASE}/bookings`, bookingData);
  return res.data;
};