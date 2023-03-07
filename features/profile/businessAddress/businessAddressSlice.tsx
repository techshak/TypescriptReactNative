import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface BusinessAddressState {
    address: string;
    state: string;
    lga: string;
    business_date_moved_address: string;
    business_office_status: number;
    outlets_count: string;
}

export interface SubmitBusinessAddressPayload {
    address: string;
    state: string | number | boolean;
    lga: string | number | boolean;
    business_date_moved_address: string;
    business_office_status: string | number | boolean;
    outlets_count: string;
}

export const submitBusinessAddress = createAsyncThunk<BusinessAddressState, SubmitBusinessAddressPayload, ThunkApiType>(
    'profile/businessAddress',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/kyc/business/address/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);
