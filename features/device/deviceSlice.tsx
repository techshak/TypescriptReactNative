import {createAsyncThunk} from '@reduxjs/toolkit';
import {EmailAddress, PhoneNumber, PostalAddress} from 'react-native-contacts';
import client, {BASE_URL} from '../../utils/network';
import {AuthState, ThunkApiType} from '../auth/authSlice';

export interface SystemDataPayload {
    manufacturer: string;
    brand: string;
    model: string;
    device_id: string;
    unique_id: string;
    system_name: string;
    system_version: string;
    battery_level: number;
    carrier: string;
    device_name: string;
    device_width: number;
    device_height: number;
}

export const sendSystemData = createAsyncThunk<void, SystemDataPayload, ThunkApiType>(
    'device/system/info',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/device/system/info/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

export interface DeviceApplicationPayload {
    application_name: string;
    application_label: string;
    last_modified_date: number;
    install_date: number;
}

export const sendDeviceApplications = createAsyncThunk<void, DeviceApplicationPayload[], ThunkApiType>(
    'device/system/apps',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/device/applications/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

export interface UserContactsPayload {
    name: string;
    email_addresses: EmailAddress[];
    phone_numbers: PhoneNumber[];
    job_title: string;
    note: string;
    postal_addresses: PostalAddress[];
}

export const sendUserContacts = createAsyncThunk<void, UserContactsPayload[], ThunkApiType>(
    'device/user/contacts',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/device/contacts/`,
            {clientBody: payload, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);

export interface UserLocation {
    location: [
        {
            latitude: number;
            longitude: number;
            accuracy: number;
            date: number;
        },
    ];
    userId: string;
}

export const sendUserLocation = createAsyncThunk<void, UserLocation, ThunkApiType>(
    'device/user/location',
    async (payload, {getState, rejectWithValue}) => {
        const {auth} = getState() as {auth: AuthState};
        return client(
            `${BASE_URL}/app/api/v1/device/${payload.userId}/userinfo/save/?d=location/`,
            {clientBody: {location: payload.location}, method: 'POST', token: auth.token},
            {rejectWithValue},
        );
    },
);
