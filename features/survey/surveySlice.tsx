import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import client, {BASE_URL} from '../../utils/network';
import {AuthState, ThunkApiType} from '../auth/authSlice';

export interface Question {
    id: string;
    position: string;
    question: string;
    question_type: number;
    minimum_score: number;
    maximum_score: number;
}

export interface QuestionState {
    survey_question: Question;
}

const initialState: QuestionState = {
    survey_question: {
        id: '',
        maximum_score: 0,
        minimum_score: 0,
        position: '',
        question: '',
        question_type: 0,
    },
};

interface QuestionPostPayload {
    answer: number;
    question_id: string;
    loan_id: string;
}

export const getFormQuestion = createAsyncThunk<Question, {question_id: string; loan_id: string}, ThunkApiType>(
    'nps/survey',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/feedback/nps/${payload.question_id!}/${payload.loan_id}/`,
            {clientBody: {}, method: 'GET', token: auth.token},
            {rejectWithValue},
        );
    },
);

export const saveFormsQuestions = createAsyncThunk<Question, QuestionPostPayload, ThunkApiType>(
    'nps/survey/save',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/feedback/nps/${payload.question_id}/${payload.loan_id}/`,
            {clientBody: {}, method: 'GET', token: auth.token},
            {rejectWithValue},
        );
    },
);

const QuestionsSlice = createSlice({
    name: 'question',
    initialState,
    reducers: {
        resetQuestionState() {
            return initialState;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getFormQuestion.fulfilled, (state: QuestionState, {payload}) => {
            const newState = {...state};
            newState.survey_question = {...payload};
            return newState;
        });
    },
});
export const {resetQuestionState} = QuestionsSlice.actions;
export default QuestionsSlice.reducer;
