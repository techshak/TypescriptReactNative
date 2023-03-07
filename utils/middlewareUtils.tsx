import {isFulfilled, isRejectedWithValue, PayloadAction} from '@reduxjs/toolkit';
import {Dispatch} from 'react';
// import {MiddlewareAPI} from 'redux';
import {invalidSessionToken, setIsLoading} from '../features/auth/authSlice';
// import {logEventUtil} from './analytics/analytics';
import {REJECT_VALUE_401} from './network';

/**
 * Auxiliary function of the actions we want to log.
 */
const shouldLogActionType = (actionType: string) => {
    // Ignore all persist actions
    if (actionType.startsWith('persist/')) {
        return false;
    }
    return true;
};

/**
 * Check if token is valid.
 */
// eslint-disable-next-line
export const authInterceptor = () => (next: Dispatch<PayloadAction<any>>) => (action: PayloadAction<any>) => {
    if (action.payload === REJECT_VALUE_401) {
        next(invalidSessionToken());
    }
    return next(action);
};

/**
 * Logs all actions and states after they are dispatched.
 */
export const logger =
    // eslint-disable-next-line
    // (store: MiddlewareAPI) => (next: Dispatch<PayloadAction<any>>) => (action: PayloadAction<any>) => {
    () => (next: Dispatch<PayloadAction<any>>) => (action: PayloadAction<any>) => {
        if (shouldLogActionType(action.type)) {
            next(setIsLoading({isLoading: true}));
            const result = next(action);

            const eventName = action.type.replace(/\//g, '_'); // replaces all / with _

            if (isFulfilled(result) || isRejectedWithValue(result)) {
                // const state = store.getState();
                // TODO check this log event util
                // logEventUtil(`api_${eventName}`.toLowerCase(), state.auth.email, 'state.auth.id');
                console.log('LOGGED', `api_${eventName}`);
            }
            next(setIsLoading({isLoading: false}));
            return result;
        }
        return next(action);
    };
