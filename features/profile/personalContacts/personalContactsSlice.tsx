import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface PersonalContactsState {
    email: string;
    phone_number: string;
}

export interface PersonalContactsPayload {
    email: string;
    phone_number: string;
}

export const submitPersonalContacts = createAsyncThunk<PersonalContactsState, PersonalContactsPayload, ThunkApiType>(
    'profile/personalContacts',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/accounts/kyc/personal/contacts/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);
