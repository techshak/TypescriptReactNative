import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface PersonalInformationState {
    title: number;
    first_name: string;
    last_name: string;
    gender: number;
    date_of_birth: string;
    marital_status: number;
    number_of_dependents: number;
    educational_background: number;
    profile_photo?: File;
}

export interface PersonalInformationPayload {
    title: string | number | boolean;
    first_name: string;
    last_name: string;
    gender: string | number | boolean;
    date_of_birth: string;
    marital_status: string | number | boolean;
    number_of_dependents: number | string | boolean;
    educational_background: string | number | boolean;
    profile_photo: File;
}

export const submitPersonalInformation = createAsyncThunk<PersonalInformationState, FormData, ThunkApiType>(
    'profile/post/personalInformation',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/accounts/kyc/personal/information/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);
