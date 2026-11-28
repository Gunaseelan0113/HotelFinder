
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/hotels';

// Get all hotels
export const getHotels = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Add a hotel
export const addHotel = async (hotelData) => {
    const response = await axios.post(API_URL, hotelData);
    return response.data;
};

// Update a hotel
export const updateHotel = async (id, hotelData) => {
    const response = await axios.put(`${API_URL}/${id}`, hotelData);
    return response.data;
};

// Delete a hotel
export const deleteHotel = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
