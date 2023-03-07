// A tiny wrapper around fetch(), inspired from
// https://kentcdodds.com/blog/replace-axios-with-a-simple-custom-fetch-wrapper
// https://redux-toolkit.js.org/usage/usage-with-typescript#createasyncthunk
import {Platform} from 'react-native';
import Config from 'react-native-config';
import {BACKEND_URL} from '../../web/config';

export const BASE_URL = Platform.OS === 'web' ? BACKEND_URL : Config.BACKEND_URL;
export const REJECT_VALUE_401 = {'401': 'true'};

export default async function client<T>(
    url: string,
    {
        clientBody,
        method,
        token,
    }: {
        clientBody: {} | {[key: string]: any} | FormData; // eslint-disable-line
        method: 'POST' | 'GET' | 'PUT';
        token?: string;
    },
    thunkApi: any = {}, // eslint-disable-line
    clientHeaders: {'Accept': string; 'Content-Type'?: string; 'Authorization'?: string} = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    },
): Promise<T> {
    let body: string | FormData = '';

    if (Object.keys(clientBody).length !== 0) {
        body = clientBody instanceof FormData ? clientBody : JSON.stringify(clientBody);
    }

    const config = {
        method,
        headers: clientHeaders,
        body,
    };

    if (token) {
        config.headers.Authorization = `TOKEN ${token}`;
    }

    try {
        const response = await window.fetch(url, config);
        if (response.status === 401) {
            return thunkApi.rejectWithValue(REJECT_VALUE_401);
        }

        if (response.status === 400 || response.status === 500) {
            return thunkApi.rejectWithValue((await response.json()) as T);
        }

        return (await response.json()) as T;
    } catch (err) {
        let errorMessage = 'An error has occurred.';

        if (err instanceof Error) {
            errorMessage = err.message;
        }

        return thunkApi.rejectWithValue({error: errorMessage});
    }
}
