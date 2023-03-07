import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../utils/network';
import {AuthState, ThunkApiType} from '../auth/authSlice';

export interface LoanApplicationType {
    request_amount: number;
    use_of_proceeds: string | number;
    request_tenor_days: string | number;
    request_repayment_periodicity: string | number;
    can_provide_cheque: string | boolean;
}

export interface MissingLoanApplicationData {
    message: string;
    button_text: string;
    navigate: string;
    provider?: string;
}

export interface LoanApplicationState {
    newLoanApplication: LoanApplicationType | null;
    loan_application_id: string;
    loanTerms?: SummaryLoanTermsRowsTypes[];
}

const initialState: LoanApplicationState = {
    newLoanApplication: null,
    loan_application_id: '',
};

export interface SendLoanApplicationPayload {
    use_of_proceeds: string | number | boolean;
    request_amount: string | number;
    request_tenor_days: string | number | boolean;
    request_repayment_periodicity: string | number | boolean;
    can_provide_cheque: string | boolean;
    loanApplicationId?: string;
}

export const sendLoanApplication = createAsyncThunk<
    MissingLoanApplicationData[],
    SendLoanApplicationPayload,
    ThunkApiType
>('loanApplication/apply', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/products/loan-application/create/`,
        {clientBody: payload, method: 'POST', token: auth.token},
        {rejectWithValue},
    );
});

export interface SummaryLoanTermsRowsTypes {
    field: string; // field sends the label of the field
    min_value: string; // min value
    max_value: string; // max value
    warning_text: string; // text type for warnings (red ones)
    info_text_button: string; // info text that can be toggled (blue ones)
    info_text: string; // the text that shows on toggle text types
}

export const getLoanApplicationTerms = createAsyncThunk<SummaryLoanTermsRowsTypes[], void, ThunkApiType>(
    'get/loanTerms',
    async (_, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/products/loan/terms/`,
            {clientBody: {}, method: 'GET', token: auth.token},
            {rejectWithValue},
        );
    },
);

export interface SendGuarantorPayload {
    title: string | number | boolean;
    first_name: string;
    last_name: string;
    gender: string | number | boolean;
    date_of_birth: string;
    bvn: string;
    email: string;
    phone_number: string;
    loanApplicationId: string;
}
export const sendGuarantor = createAsyncThunk<LoanApplicationState, SendGuarantorPayload, ThunkApiType>(
    'loanApplication/guarantor',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/products/loan-application/${payload.loanApplicationId}/guarantor/create/`,
            {
                clientBody: {
                    title: payload.title,
                    first_name: payload.first_name,
                    last_name: payload.last_name,
                    gender: payload.gender,
                    date_of_birth: payload.date_of_birth,
                    bvn: payload.bvn,
                    email: payload.email,
                    phone_number: payload.phone_number,
                },
                method: 'POST',
                token: auth.token,
            },
            {rejectWithValue},
        );
    },
);

export interface GetLoanOfferType {
    has_offer_letter: boolean;
    offer_letter: string;
    offer_letter_pending_approval: boolean;
}

export const getLoanOfferApi = createAsyncThunk<GetLoanOfferType, {loanApplicationId: string}, ThunkApiType>(
    'loanApplication/answer/offer',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/products/loan-application/${payload.loanApplicationId}/offer-letter/`,
            {clientBody: {}, method: 'GET', token: auth.token},
            {rejectWithValue},
        );
    },
);

export interface AnswerLoanOfferType {
    loanApplicationId: string;
    decision: string;
}

export const answerLoanOffer = createAsyncThunk<GetLoanOfferType, AnswerLoanOfferType, ThunkApiType>(
    'loanApplication/answer/offer',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/products/loan-application/${payload.loanApplicationId}/offer-letter/`,
            {clientBody: {decision: payload.decision}, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

export const sendMandateForm = createAsyncThunk<
    GetLoanOfferType,
    {form_data: FormData; loanApplicationId: string},
    ThunkApiType
>('loanApplication/send/mandate', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/products/loan-application/${payload.loanApplicationId!}/offer-letter/`,
        {clientBody: payload.form_data, method: 'POST', token: auth.token},
        {rejectWithValue},
    );
});

export const editLoanApplicationSummary = createAsyncThunk<
    LoanApplicationState,
    SendLoanApplicationPayload,
    ThunkApiType
>('loanApplication/edit', async (payload, {getState, rejectWithValue}) => {
    const {auth} = getState() as {auth: AuthState};
    return client(
        `${BASE_URL}/app/api/v1/products/loan-application/${payload.loanApplicationId!}/change/loan-terms/`,
        {
            clientBody: {
                use_of_proceeds: payload.use_of_proceeds,
                request_amount: payload.request_amount,
                request_tenor_days: payload.request_tenor_days,
                request_repayment_periodicity: payload.request_repayment_periodicity,
                can_provide_cheque: payload.can_provide_cheque,
            },
            method: 'POST',
            token: auth.token,
        },
        {rejectWithValue},
    );
});

const loanApplicationSlice = createSlice({
    name: 'loanApplication',
    initialState,
    reducers: {
        setInitialState() {
            return initialState;
        },
        setLoanApplicationTerms(state: LoanApplicationState, {payload}) {
            return {...state, newLoanApplication: payload};
        },
        // Deep link populate reducer with params
        loanApplicationSliceParamsFromDeepLink(state: LoanApplicationState, action) {
            const newState = {...state};
            newState.loan_application_id = action.payload.loan_application_id;
            return newState;
        },
        // Deep link populate reducer with params
        loanApplicationCreateSliceParamsFromDeepLink(state: LoanApplicationState, {payload}) {
            const newState = {
                ...state,
                newLoanApplication: {
                    use_of_proceeds: parseInt(payload.loanReason, 10),
                    request_amount: parseInt(payload.loanAmount, 10),
                    request_tenor_days: parseInt(payload.tenor, 10),
                    request_repayment_periodicity: parseInt(payload.periodicity, 10),
                    can_provide_cheque: payload.can_provide_cheque,
                },
            };
            return newState;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getLoanApplicationTerms.fulfilled, (state: LoanApplicationState, {payload}) => {
            state.loanTerms = payload;
        });
    },
});

export const {
    setInitialState,
    setLoanApplicationTerms,
    loanApplicationSliceParamsFromDeepLink,
    loanApplicationCreateSliceParamsFromDeepLink,
} = loanApplicationSlice.actions;

export default loanApplicationSlice.reducer;
