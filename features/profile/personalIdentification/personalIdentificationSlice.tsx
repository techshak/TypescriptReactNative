import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface PersonalIdentificationState {
    bvn: string;
    nigeria_identification_type: string | number | boolean;
    identification_number: string;
    identity_document: string;
}

export interface SubmitPersonalIdentificationPayload {
    bvn: string;
    nigeria_identification_type: string | number | boolean;
    identification_number: string;
    identity_document: File;
}
export const submitPersonalIdentification = createAsyncThunk<
    SubmitPersonalIdentificationPayload,
    FormData,
    ThunkApiType
>('profile/personalIdentification', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/accounts/kyc/personal/identification/`,
        {clientBody: payload, method: 'POST', token: auth.token},
        {rejectWithValue},
    );
});
