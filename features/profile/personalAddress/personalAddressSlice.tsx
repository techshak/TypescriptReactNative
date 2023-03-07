import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface PersonalAddressState {
    address: string;
    state: string;
    lga: string;
    date_moved_address: string;
    residence: number;
}

export interface PersonalAddressPayload {
    address: string;
    state: string | number | boolean;
    lga: string | number | boolean;
    date_moved_address: string;
    residence: string | number | boolean;
}

export const submitPersonalAddress = createAsyncThunk<PersonalAddressState, PersonalAddressPayload, ThunkApiType>(
    'profile/personalAddress',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/accounts/kyc/personal/address/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);
