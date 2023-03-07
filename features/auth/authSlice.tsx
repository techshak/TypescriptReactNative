import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {ErrorType, IDLE_STATUS} from '../../constants/typesConstants';
import client, {BASE_URL} from '../../utils/network';

const VALID_STATUS = 'valid';
const INVALID_STATUS = 'invalid';

type TokenStatus = typeof IDLE_STATUS | typeof VALID_STATUS | typeof INVALID_STATUS;

export interface ThunkApiType {
    getState: () => AuthState;
    rejectValue: ErrorType;
}

export interface AuthState {
    token: string;
    isLoading: boolean;
    token_status: TokenStatus;
    message: string;
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    banking: {
        collection_account: {
            bank_name: string;
            bank_account_number: string;
        };
    };
    app_version_status: string;
    loginOrRegister: boolean;
    loan_estimate: string;
    // Now Now
    valid_code: boolean;
    error?: string;
    // Deep Link
    deepLinkData?: {
        screen: string;
    };
}

interface AuthData {
    id: string;
    email: string;
    token: string;
    app_version_status: string;
}

const initialState: AuthState = {
    token: '',
    isLoading: true,
    token_status: IDLE_STATUS,
    message: '',
    id: '',
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    banking: {
        collection_account: {
            bank_name: '',
            bank_account_number: '',
        },
    },
    app_version_status: '',
    loginOrRegister: true,
    loan_estimate: '100000',
    // Now Now
    valid_code: false,
};

export const validateToken = createAsyncThunk<{}, void, ThunkApiType>(
    'auth/validateToken',
    async (_, {rejectWithValue}) =>
        client(`${BASE_URL}/app/api/v1/accounts/validate-token/`, {clientBody: {}, method: 'GET'}, {rejectWithValue}),
);

export interface PayloadType {
    email: string;
    password: string;
    app_version?: string;
    firebase_id?: string;
}

export const login = createAsyncThunk<AuthData, PayloadType, ThunkApiType>(
    'auth/login',
    async (payload, {rejectWithValue}) =>
        client(`${BASE_URL}/app/api/v1/accounts/login/`, {clientBody: payload, method: 'POST'}, {rejectWithValue}),
);

export interface TemporaryAccountPayload {
    email: string;
    monthly_revenue: number;
}

export const temporaryAccount = createAsyncThunk<
    {email: string; loan_estimate: string},
    TemporaryAccountPayload,
    ThunkApiType
>('auth/temporaryAccount', async (payload, {rejectWithValue}) =>
    client(`${BASE_URL}/app/api/v1/accounts/temporary/`, {clientBody: payload, method: 'POST'}, {rejectWithValue}),
);

export interface SignUpPayload {
    first_name: string;
    last_name: string;
    phone_number: string;
    email: string;
    password: string;
    app_version?: string;
    lead: number | string;
    firebase_id?: string;
}

export const signUp = createAsyncThunk<AuthData, SignUpPayload, ThunkApiType>(
    'auth/signUp',
    async (payload, {rejectWithValue}) =>
        client(`${BASE_URL}/app/api/v1/accounts/register/`, {clientBody: payload, method: 'POST'}, {rejectWithValue}),
);

export interface RecoverPasswordPayload {
    email: string;
}

export const recoverPassword = createAsyncThunk<{}, RecoverPasswordPayload, ThunkApiType>(
    'auth/recoverPassword',
    async (payload, {rejectWithValue}) =>
        client(
            `${BASE_URL}/app/api/v1/accounts/reset-password/`,
            {clientBody: payload, method: 'POST'},
            {rejectWithValue},
        ),
);

export interface SubmitResetPasswordPayload {
    new_password_1: string;
    new_password_2: string;
    uid: string;
    token: string;
}

export const submitResetPassword = createAsyncThunk<{}, SubmitResetPasswordPayload, ThunkApiType>(
    'auth/submitResetPassword',
    async (payload, {rejectWithValue}) =>
        client(
            `${BASE_URL}/app/api/v1/accounts/api-reset-password/`,
            {clientBody: payload, method: 'POST'},
            {rejectWithValue},
        ),
);

// Now Now
interface InvitationResponse {
    valid_code: boolean;
    error: string;
}
export const getNowNowPassword = createAsyncThunk<InvitationResponse, {invitationKey: string}, ThunkApiType>(
    'auth/getNowNowPassword',
    async (payload, {rejectWithValue}) =>
        client(
            `${BASE_URL}/app/api/v1/accounts/profile-invitation/${payload.invitationKey}`,
            {clientBody: {}, method: 'GET'},
            {rejectWithValue},
        ),
);

export interface CreateNowNowPasswordPayload {
    password_1: string;
    password_2: string;
    invitationKey: string;
}

export const createNowNowPassword = createAsyncThunk<
    AuthData | InvitationResponse,
    CreateNowNowPasswordPayload,
    ThunkApiType
>('auth/createNowNowPassword', async (payload, {rejectWithValue}) => {
    return client(
        `${BASE_URL}/app/api/v1/accounts/profile-invitation/${payload.invitationKey!}`,
        {
            clientBody: {
                password_1: payload.password_1,
                password_2: payload.password_2,
            },
            method: 'POST',
        },
        {rejectWithValue},
    );
});

interface EmailConfirmationPayload {
    email: string;
}

// Confirm email
export const requestConfirmEmail = createAsyncThunk<{message: string}, EmailConfirmationPayload, ThunkApiType>(
    'auth/requestConfirmEmail',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/accounts/request/email-verification/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

export const userConfirmEmail = createAsyncThunk<{}, {token: string}, ThunkApiType>(
    'auth/userConfirmEmail',
    async (payload, {rejectWithValue}) =>
        client(
            `${BASE_URL}/app/api/v1/accounts/email-verification/token/${payload.token}/`,
            {clientBody: payload, method: 'POST'},
            {rejectWithValue},
        ),
);

// Adjust data
export interface UpdateAdjustPayload {
    adjust_data: {
        deferredDeepLinkURLContent: string;
        initialDeepLinkURLContent: string;
        attribution: string;
    };
}

export const updateAdjust = createAsyncThunk<{}, UpdateAdjustPayload, ThunkApiType>(
    'auth/updateAdjustData',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/accounts/update-adjust-data/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setIsLoading(state: AuthState, {payload}) {
            return {...state, ...payload};
        },
        setOnboardingWatched(state: AuthState) {
            const newState = {...state};
            return newState;
        },
        logout(state: AuthState) {
            const newState = {...state};
            newState.token = '';
            newState.message = '';
            return newState;
        },
        invalidSessionToken(state: AuthState) {
            const newState = {...state};
            newState.token = '';
            newState.message = 'Your session has expired. Please sign in again.';
            return newState;
        },
        resetAuthSlice(state: AuthState) {
            const newState = {...initialState};
            newState.token = '';
            newState.message = state.message;
            newState.email = state.email;
            newState.id = state.id;
            return newState;
        },
        setInitialState(state: AuthState) {
            const newState = {...initialState};
            newState.token = state.token;
            return newState;
        },
        setAuthMessage(state: AuthState, {payload}) {
            const newState = {...state};
            newState.message = payload.message;
            return newState;
        },
        setMessageDisabledApp(state: AuthState) {
            const newState = {...state};
            newState.message = 'Your version of the app has been disabled. Please update in the store.';
            return newState;
        },
        setMessageOudatedApp(state: AuthState) {
            const newState = {...state};
            newState.message = 'Please update your app in the store.';
            return newState;
        },
        setLoginOrRegister(state: AuthState) {
            const newState = {...state};
            newState.loginOrRegister = !state.loginOrRegister;
            return newState;
        },
        resetNowNowStore(state: AuthState) {
            const newState = {...state};
            newState.valid_code = false;
            newState.error = undefined;
            return newState;
        },
        autoLogin(state: AuthState, {payload}) {
            const newState = {...state, ...payload};
            return newState;
        },
        cleanDeepLink(state: AuthState) {
            const newState = {...state};
            newState.deepLinkData = undefined;
            newState.token_status = IDLE_STATUS;
            return newState;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(validateToken.rejected, (state: AuthState) => {
                state.token_status = 'invalid';
            })
            .addCase(validateToken.fulfilled, (state: AuthState) => {
                state.token_status = 'valid';
            })
            .addCase(login.fulfilled, (state: AuthState, {payload}) => {
                state.message = '';
                state.id = payload.id;
                state.email = payload.email;
                state.token = payload.token;
                state.app_version_status = payload.app_version_status;
            })
            .addCase(signUp.fulfilled, (state: AuthState, {payload}) => {
                state.message = '';
                state.id = payload.id;
                state.email = payload.email;
                state.token = payload.token;
                state.app_version_status = payload.app_version_status;
            })
            .addCase(temporaryAccount.fulfilled, (state: AuthState, {payload}) => {
                state.email = payload.email;
                state.loan_estimate = payload.loan_estimate;
            })
            // Now Now
            .addCase(createNowNowPassword.fulfilled, (state: AuthState, {payload}) => {
                if ('valid_code' in payload) {
                    state.valid_code = payload.valid_code;
                } else {
                    state.id = payload.id;
                    state.email = payload.email;
                    state.token = payload.token;
                    state.app_version_status = payload.app_version_status;
                }
            })
            // Email confirmation
            .addCase(requestConfirmEmail.fulfilled, (state: AuthState, {payload}) => {
                state.message = payload.message;
            });
    },
});

export const {
    setIsLoading,
    setOnboardingWatched,
    logout,
    resetAuthSlice,
    setInitialState,
    setAuthMessage,
    setMessageDisabledApp,
    setMessageOudatedApp,
    setLoginOrRegister,
    resetNowNowStore,
    autoLogin,
    cleanDeepLink,
    invalidSessionToken,
} = authSlice.actions;

export default authSlice.reducer;
