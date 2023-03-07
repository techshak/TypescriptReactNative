import {createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../../utils/network';
import {OkraDataType} from '../../../components/okraCard/okraUtils';
import {AuthState, ThunkApiType} from '../../auth/authSlice';

export interface BankAccount {
    bank_id: string;
    bank_name: string;
    bank_account_number: string;
    bank_statements: [];
    is_primary: boolean;
}

// Add bank account
export interface FinancialBankAccountPayload {
    bank_name: string | number | boolean;
    bank_account_number: string;
}

export interface AddBankAccountResponse {
    details_bank_id: string;
}

export const submitFinancialAddBankAccount = createAsyncThunk<
    AddBankAccountResponse,
    FinancialBankAccountPayload,
    ThunkApiType
>('profile/addBankAccount', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/business/kyc/financial/bank_account/add/`,
        {clientBody: payload, method: 'POST', token: auth.token},
        {rejectWithValue},
    );
});

export interface BankAccountPayload {
    bankAccountId: string;
}

// Delete bank account
export const submitFinancialDeleteBankAccount = createAsyncThunk<{}, BankAccountPayload, ThunkApiType>(
    'profile/deleteBankAccount',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/kyc/financial/bank_account/${payload.bankAccountId}/delete/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

// Make primary bank account
export const submitFinancialMakePrimaryBankAccount = createAsyncThunk<{}, BankAccountPayload, ThunkApiType>(
    'profile/makePrimaryBankAccount',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/kyc/financial/bank_account/${payload.bankAccountId}/make_primary/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

interface AddStatementResponse {
    id: string;
    url: string;
}

// Add bank statement to bank account
export const addStatement = createAsyncThunk<
    AddStatementResponse,
    {formData: FormData; bankAccountId: string},
    ThunkApiType
>('profile/add/bank/statement', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/business/kyc/financial/bank_account/${payload.bankAccountId}/bank_statement/add/`,
        {clientBody: payload.formData, method: 'POST', token: auth.token},
        {rejectWithValue},
    );
});

// Delete bank statement
export const deleteStatement = createAsyncThunk<{}, {documentId: string}, ThunkApiType>(
    'profile/delete/bank/statement',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/kyc/financial/bank_statement/${payload.documentId!}/delete/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

// Mono
export interface MonoPayload {
    mono_token: string;
}
export const monoIntegration = createAsyncThunk<{}, MonoPayload, ThunkApiType>(
    'profile/mono/integration',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/mono/submit-token/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

// Okra
export const okraIntegration = createAsyncThunk<{}, OkraDataType, ThunkApiType>(
    'profile/okra/integration',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/okra/submit-customer-id/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

// Change provider
export const changeProvider = createAsyncThunk<string, {provider: string | undefined}, ThunkApiType>(
    'profile/change/provider',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/business/financial/bank_statement/get_provider_after/${payload.provider}/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);
