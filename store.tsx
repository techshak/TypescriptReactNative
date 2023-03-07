import {configureStore} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {combineReducers, createStore} from 'redux';
import {persistReducer, persistStore} from 'redux-persist';
import authReducer, {AuthState} from './features/auth/authSlice';
import homeReducer, {HomeState} from './features/home/homeSlice';
import loanApplicationReducer, {LoanApplicationState} from './features/loanApplication/loanApplicationSlice';
import surveyReducer, {QuestionState} from './features/survey/surveySlice';
import {authInterceptor, logger} from './utils/middlewareUtils';
import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';

export interface CombinedAppState {
    auth: AuthState;
    home: HomeState;
    loanApplication: LoanApplicationState;
    survey: QuestionState;
}

const reducers = combineReducers({
    // auth
    auth: authReducer,
    // home
    home: homeReducer,
    // loan application
    loanApplication: loanApplicationReducer,
    survey: surveyReducer,
});

const appStore = createStore(reducers);
export default appStore;

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['auth'],
};

const persistedReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }).concat(authInterceptor, logger),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;

export const useAppDispatch = () => useDispatch<typeof store.dispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
