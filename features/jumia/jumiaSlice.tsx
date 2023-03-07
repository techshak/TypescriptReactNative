import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../utils/network';
import {AuthState, ThunkApiType} from '../auth/authSlice';

export interface JumiaFinancialInformationPayload {
    bank_name: string | number | boolean;
    bank_account_name: string;
    bank_account_number: string;
    bvn: string;
    identity_document: File;
}

export const submitJumiaFinancialInformation = createAsyncThunk<{}, FormData, ThunkApiType>(
    'profile/partnerAddBankAccount',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/jumia/financial/info/add/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

// Validate Jumia user statements exist
export const validateJumiaUserStatementsExist = createAsyncThunk<{}, void, ThunkApiType>(
    'profile/validateJumiaUserStatementsExist',
    async (_, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/jumia/financial/bank_statement/validate/`,
            {clientBody: {}, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);
