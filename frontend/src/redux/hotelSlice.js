
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getHotels,
  addHotel,
  updateHotel,
  deleteHotel
} from '../services/hotelService';

export const fetchHotels = createAsyncThunk(
  'hotels/fetchHotels',
  async () => await getHotels()
);

export const createHotel = createAsyncThunk(
  'hotels/createHotel',
  async (hotelData) => await addHotel(hotelData)
);

export const editHotel = createAsyncThunk(
  'hotels/editHotel',
  async ({ id, hotelData }) => await updateHotel(id, hotelData)
);

export const removeHotel = createAsyncThunk(
  'hotels/removeHotel',
  async (id) => {
    await deleteHotel(id);
    return id;
  }
);

const hotelSlice = createSlice({
  name: 'hotels',

  initialState: {
    hotels: [],
    loading: false,
    error: null
  },

  reducers: {},


extraReducers: (builder) => {
  builder

    // Fetch Hotels
    .addCase(fetchHotels.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchHotels.fulfilled, (state, action) => {
      state.loading = false;
      state.hotels = action.payload.hotels;
    })
    .addCase(fetchHotels.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    })

    // Add Hotel
    .addCase(createHotel.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(createHotel.fulfilled, (state, action) => {
      state.loading = false;
      state.hotels.push(action.payload.hotel);
    })
    .addCase(createHotel.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    })

    // Edit Hotel
    .addCase(editHotel.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(editHotel.fulfilled, (state, action) => {
      state.loading = false;

      const index = state.hotels.findIndex(
        hotel => hotel.id === action.payload.hotel.id
      );

      if (index !== -1) {
        state.hotels[index] = action.payload.hotel;
      }
    })
    .addCase(editHotel.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    })

    // Delete Hotel
    .addCase(removeHotel.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(removeHotel.fulfilled, (state, action) => {
      state.loading = false;
      state.hotels = state.hotels.filter(
        hotel => hotel.id !== action.payload
      );
    })
    .addCase(removeHotel.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
}

});
    

export default hotelSlice.reducer;
