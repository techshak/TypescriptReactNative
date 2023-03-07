import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../utils/network';
import {AuthState, ThunkApiType} from '../auth/authSlice';

export interface SubmitOnboardingProfilePayload {
    first_name: string;
    last_name: string;
    date_of_birth: string;
    // profile_photo: File | AndroidFileType;
    profile_photo: string;

    bvn: string;
    nigeria_identification_type: string | number | boolean;
    identification_number: string;
    // identity_document: File | AndroidFileType;
    identity_document: string;

    address: string;
    state: string | number | boolean;
    lga: string | number | boolean;
    date_moved_address: string;
}

export interface SubmitOnboardingBusinessPayload {
    address: string;
    state: string | number | boolean;
    lga: string | number | boolean;
    business_date_moved_address: string;

    business_type: number | string | boolean;
    is_registered: string | number | boolean;

    business_name: string;
    business_sector: number | string | boolean;
    business_date_of_incorporation: string;
    business_activities: string[];
}

export const submitOnboardingProfile = createAsyncThunk<SubmitOnboardingProfilePayload, FormData, ThunkApiType>(
    'onboarding/personal',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/accounts/onboarding/personal/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
            {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
            },
        );
    },
);

export const submitOnboardingBusiness = createAsyncThunk<
    SubmitOnboardingBusinessPayload,
    SubmitOnboardingBusinessPayload,
    ThunkApiType
>('onboarding/business', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/business/onboarding/business/`,
        {clientBody: payload, method: 'POST', token: auth.token},
        {rejectWithValue},
    );
});
