import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface ChangePasswordState {}

export interface SubmitChangePasswordPayload {
    password: string;
    new_password_1: string;
    new_password_2: string;
}

export const submitChangePassword = createAsyncThunk<ChangePasswordState, SubmitChangePasswordPayload, ThunkApiType>(
    'profile/changePassword',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/accounts/change-password/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);
