import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {AppMessageProps} from '../../components/appMessage/appMessages';
import client, {BASE_URL} from '../../utils/network';
import {AuthState, ThunkApiType} from '../auth/authSlice';
import {BusinessAddressState} from '../profile/businessAddress/businessAddressSlice';
import {BusinessInformationState} from '../profile/businessInformation/businessInformationSlice';
import {BusinessOrganizationState} from '../profile/businessOrganization/businessOrganizationSlice';
import {BankAccount} from '../profile/financialBankAccount.tsx/financialBankAccountSlice';
import {PersonalAddressState} from '../profile/personalAddress/personalAddressSlice';
import {PersonalContactsState} from '../profile/personalContacts/personalContactsSlice';
import {PersonalIdentificationState} from '../profile/personalIdentification/personalIdentificationSlice';
import {PersonalInformationState} from '../profile/personalInformation/personalInformationSlice';

export interface Installment {
    id: number;
    amount: number;
    penalty: number;
    amount_remaining: number;
    status: '' | 'PAID' | 'OVERDUE' | 'PAID PARTIALLY';
    date_due: string;
}

export interface BankUssdList {
    value: string;
    name: string;
    format: string;
}

export interface WarningType {
    warning_status: WarningStatusType[];
    application_status: WarningStatusType[];
    information_status: WarningStatusType[];
}

export interface WarningStatusType {
    headline: string;
    message: string;
    missing_docs?: string[];
    missing_data?: string[];
    button?: string;
}

export interface OngoingLoanApplicationType {
    id: string;
    request_amount: number;
    use_of_proceeds: string;
    request_tenor_days: string;
    request_repayment_periodicity: string;
    can_provide_cheque: boolean;
    offer_letter_pending: boolean;
    pending_guarantor: boolean;
    guarantor:
        | {
              title: string;
              firstName: string;
              lastName: string;
              gender: string;
              dateOfBirth: string;
              nin: string;
              email: string;
              phoneNumber: string;
          }
        | {};
    warnings: WarningType;
    loan_terms_editable: boolean;
}

export interface KYCStatus {
    business: boolean;
    personal: boolean;
}

export interface ActiveLoanType {
    id: string;
    amount_disbursed: string;
    date_disbursed: string;
    amount_paid: string;
    amount_outstanding: string;
    amount_overdue: string;
    amount_next_payment: string;
    days_in_arrears: string;
    date_next_payment: string;
    installments: Installment[] | [];
    list_ussd_for_next_installment: BankUssdList[];
}

export interface GraphicData {
    amount: number;
    label: string;
}

export interface Nps {
    question_id: string;
    loan_id: string;
}

interface UserDataType {
    user_submitted_rating?: boolean;
    email_confirmed?: boolean;
    personal_address?: PersonalAddressState;
    personal_contacts?: PersonalContactsState;
    personal_identification?: PersonalIdentificationState;
    personal_information?: PersonalInformationState;
}

export interface HomeState {
    active_loan?: ActiveLoanType | null;
    ongoing_application?: OngoingLoanApplicationType | null;
    message?: string;
    kyc: KYCStatus;
    nps_survey: Nps | null;
    warnings: WarningType | null;
    user_data: UserDataType;
    business_data: {
        business_address?: BusinessAddressState;
        business_information?: BusinessInformationState;
        business_organization?: BusinessOrganizationState;
    };
    financial_data: {
        bank_accounts?: BankAccount[];
    } | null;
    appMessages?: {
        messages: AppMessageProps[];
        display: boolean;
    };
}

const initialState: HomeState = {
    kyc: {
        business: false,
        personal: false,
    },
    nps_survey: null,
    warnings: null,
    user_data: {},
    business_data: {},
    financial_data: {},
};

export const getUpdates = createAsyncThunk<HomeState, void, ThunkApiType>(
    'home/updates',
    async (_, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/dashboard/index/`,
            {clientBody: {}, method: 'GET', token: auth.token},
            {rejectWithValue},
        );
    },
);

export interface SubmitUserRatingPayload {
    user_rating: number;
}

export const submitUserRating = createAsyncThunk<{user_data: UserDataType}, SubmitUserRatingPayload, ThunkApiType>(
    'home/rating',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/accounts/user/rating/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

const homeSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {
        resetHomeState() {
            return initialState;
        },
        setMessage(state: HomeState, {payload}) {
            return {...state, ...payload};
        },
        hideMessage(state: HomeState) {
            let newAppMessages = state.appMessages;
            if (newAppMessages) {
                if (newAppMessages.messages.length >= 1) {
                    newAppMessages = {
                        messages: newAppMessages.messages.filter((_, index) => index >= 1),
                        display: false,
                    };
                } else {
                    newAppMessages = undefined;
                }
            }
            return {...state, appMessages: newAppMessages};
        },
        addMessages(state: HomeState, {payload}) {
            if (state.appMessages && state.appMessages.messages.length > 0) {
                return {...state, appMessages: {messages: [...payload, ...state.appMessages.messages], display: false}};
            }
            return {...state, appMessages: {messages: [...payload], display: false}};
        },
        showMessage(state: HomeState) {
            if (state.appMessages) {
                return {...state, appMessages: {messages: [...state.appMessages.messages], display: true}};
            }
            return {...state};
        },
        // Deep link populate reducer with params
        surveySliceParamsFromDeepLink(state: HomeState, action) {
            const newState = {...state};
            if (newState.nps_survey) {
                return newState;
            }
            newState.nps_survey = {...action.payload};
            return newState;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getUpdates.fulfilled, (state: HomeState, {payload}) => {
                return {...state, ...payload};
            })
            .addCase(submitUserRating.fulfilled, (state: HomeState, {payload}) => {
                state.user_data = payload.user_data;
            });
    },
});
export const {setMessage, resetHomeState, surveySliceParamsFromDeepLink, hideMessage, addMessages, showMessage} =
    homeSlice.actions;
export default homeSlice.reducer;
