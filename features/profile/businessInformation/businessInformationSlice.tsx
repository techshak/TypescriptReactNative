import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface BusinessInformationState {
    business_name: string;
    business_sector: number;
    business_date_of_incorporation: string;
    average_monthly_sales: number;
    business_activities: string[];
    business_description: string;
}

export interface SubmitBusinessInformationPayload {
    business_name: string;
    business_sector: number | string | boolean;
    business_date_of_incorporation: string;
    average_monthly_sales: number | string | boolean;
    business_activities: string[];
    business_description: string;
}
export const submitBusinessInformation = createAsyncThunk<
    BusinessInformationState,
    SubmitBusinessInformationPayload,
    ThunkApiType
>('profile/businessInformation', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/business/kyc/business/information/`,
        {clientBody: payload, method: 'POST', token: auth.token},
        {rejectWithValue},
    );
});
