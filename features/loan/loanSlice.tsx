import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../utils/network';
import {AuthState, ThunkApiType} from '../auth/authSlice';

export interface LoanHistoryData {
    id: string;
    amount: number;
    status: string;
    date: string;
}

export const getHistoryLoansData = createAsyncThunk<LoanHistoryData[], void, ThunkApiType>(
    'loan/historyLoans',
    async (_, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/products/loan/history`,
            {clientBody: {}, method: 'GET', token: auth.token},
            {rejectWithValue},
        );
    },
);
