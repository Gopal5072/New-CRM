import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface Deal {
  _id: string;
  title: string;
  description: string;
  value: number;
  currency: string;
  stage: string;
  company: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  expectedCloseDate?: string;
  user: {
    _id: string;
    name: string;
    email: string;
    company: string;
  };
  notes: Array<{
    text: string;
    createdAt: string;
    user: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface DealState {
  deals: Deal[];
  deal: Deal | null;
  isError: boolean;
  isSuccess: boolean;
  isLoading: boolean;
  message: string;
}

const initialState: DealState = {
  deals: [],
  deal: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

// Get auth token from localStorage
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user).token : null;
  }
  return null;
};

// Create deal
export const createDeal = createAsyncThunk(
  'deals/create',
  async (dealData: any, thunkAPI) => {
    try {
      const token = getAuthToken();
      const response = await axios.post('/api/deals', dealData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error: any) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get all deals
export const getDeals = createAsyncThunk(
  'deals/getAll',
  async (_, thunkAPI) => {
    try {
      const token = getAuthToken();
      const response = await axios.get('/api/deals', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error: any) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get single deal
export const getDeal = createAsyncThunk(
  'deals/getOne',
  async (id: string, thunkAPI) => {
    try {
      const token = getAuthToken();
      const response = await axios.get(`/api/deals/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error: any) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Update deal
export const updateDeal = createAsyncThunk(
  'deals/update',
  async ({ id, dealData }: { id: string; dealData: any }, thunkAPI) => {
    try {
      const token = getAuthToken();
      const response = await axios.put(`/api/deals/${id}`, dealData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error: any) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete deal
export const deleteDeal = createAsyncThunk(
  'deals/delete',
  async (id: string, thunkAPI) => {
    try {
      const token = getAuthToken();
      await axios.delete(`/api/deals/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return id;
    } catch (error: any) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const dealSlice = createSlice({
  name: 'deals',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createDeal.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createDeal.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.deals.push(action.payload.data);
      })
      .addCase(createDeal.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload as string;
      })
      .addCase(getDeals.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDeals.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.deals = action.payload.data;
      })
      .addCase(getDeals.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload as string;
      })
      .addCase(getDeal.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDeal.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.deal = action.payload.data;
      })
      .addCase(getDeal.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload as string;
      })
      .addCase(updateDeal.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateDeal.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.isSuccess = true;
        const index = state.deals.findIndex(
          (deal) => deal._id === action.payload.data._id
        );
        if (index !== -1) {
          state.deals[index] = action.payload.data;
        }
        state.deal = action.payload.data;
      })
      .addCase(updateDeal.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload as string;
      })
      .addCase(deleteDeal.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteDeal.fulfilled, (state, action: PayloadAction<string>) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.deals = state.deals.filter((deal) => deal._id !== action.payload);
      })
      .addCase(deleteDeal.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload as string;
      });
  },
});

export const { reset } = dealSlice.actions;
export default dealSlice.reducer; 