import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface Shareholder {
    user_id: string;
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    roles: string;
    application_home_address: string;
}

export interface BusinessOrganizationState {
    number_employees: string;
    number_employees_woman: string;
    position: number;
    years_in_business: number;
    business_type: string;
    rc_bn_number: string;
    is_registered: number | string | boolean;
    // TODO FIND BETTER TYPING
    // eslint-disable-next-line
    cac_documents: any;
    edit: boolean;
    // Details
    shareholder_data: Shareholder[];
    id: string;
    first_name: string;
    last_name: string;
    phone_number: string;
    email: string;
    roles: string;
    application_home_address: string;
    success_message: string;
}

export interface PayloadSubmitBusinessOrganization {
    number_employees: string;
    number_employees_woman: string;
    position: string | number | boolean;
    years_in_business: string | number | boolean;
    business_type: string | number | boolean;
    rc_bn_number: string;
    is_registered: number | string | boolean;
}

export const submitBusinessOrganization = createAsyncThunk<
    BusinessOrganizationState,
    PayloadSubmitBusinessOrganization,
    ThunkApiType
>('profile/businessOrganization', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/business/kyc/business/organization/`,
        {clientBody: payload, method: 'POST', token: auth.token},
        {rejectWithValue},
    );
});

export interface RCNumberPayload {
    rc_bn_number: string;
}

export const addRCNumber = createAsyncThunk<RCNumberPayload, RCNumberPayload, ThunkApiType>(
    'profile/rc/number',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/kyc/business/registered-data/add/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

export const getCacCertificates = createAsyncThunk<BusinessOrganizationState, void, ThunkApiType>(
    'profile/get/cac/certificates',
    async (_, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/kyc/business/cac-certificates/list/`,
            {clientBody: {}, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

export const addCacCertificate = createAsyncThunk<BusinessOrganizationState, FormData, ThunkApiType>(
    'profile/add/cac/certificate',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/kyc/business/cac-certificate/add/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

export const deleteCacCertificate = createAsyncThunk<BusinessOrganizationState, {documentId: string}, ThunkApiType>(
    'profile/delete/cac/certificate',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/kyc/business/cac-certificates/${payload.documentId}/delete/`,
            {clientBody: {}, method: 'GET', token: auth.token},
            {rejectWithValue},
        );
    },
);

export interface ShareholderPayload {
    user_id?: string;
    first_name: string;
    last_name: string;
    phone_number: string;
    email: string;
    roles: string | boolean | number;
    application_home_address: string;
}
// Add shareholder
export const submitBusinessShareholder = createAsyncThunk<Shareholder, ShareholderPayload, ThunkApiType>(
    'profile/addShareholder',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        if (payload.user_id) {
            return client(
                `${BASE_URL}/app/api/v1/accounts/business/shareholder/${payload.user_id}/edit/`,
                {clientBody: payload, method: 'POST', token: auth.token},
                {rejectWithValue},
            );
        }
        return client(
            `${BASE_URL}/app/api/v1/accounts/business/shareholder/create/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

// Delete shareholder
export const submitBusinessDeleteShareholder = createAsyncThunk<
    BusinessOrganizationState,
    {shareholderId: string},
    ThunkApiType
>('profile/deleteShareholder', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/accounts/business/shareholder/${payload.shareholderId}/delete/`,
        {clientBody: {}, method: 'GET', token: auth.token},
        {rejectWithValue},
    );
});
