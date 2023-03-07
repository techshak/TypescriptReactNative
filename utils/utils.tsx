import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';

import Config from 'react-native-config';
import {ErrorType} from '../constants/typesConstants';
import reportError from './crashlytics/crashlytics';

const {PhoneNumberFormat, PhoneNumberUtil} = require('google-libphonenumber');

const phoneUtil = PhoneNumberUtil.getInstance();

export const getError = (field: string, object: ErrorType | undefined) => {
    // maybe we'll need to improve this, now just getting the first error in the list
    if (object && field in object) {
        return object[field][0];
    }

    return null;
};

export const formatNumber = (number: number | string) => {
    if (number) return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return '0';
};

export const displayDate = (date: string) => {
    return moment(date, 'YYYY-MM-DD').format('DD-MM-YYYY');
};

export const databaseDateFormat = (date: string) => {
    return moment(date, 'DD-MM-YYYY').format('YYYY-MM-DD');
};

export const daysLeft = (date: string) => {
    return moment(date, 'DD/MM/YYYY').fromNow();
};

export const getLabel = (choices: {value: string | number; label: string}[], value: string | number) => {
    const choice = choices.find((obj: {value: string | number; label: string}) => obj.value === value);
    if (choice !== undefined) {
        return choice.label;
    }
    return '';
};

export const removeElement = (el: string | number, arr: string[] | number[]) => {
    const index = arr.findIndex((i) => i === el);
    if (index > -1) {
        arr.splice(index, 1);
    }
    return arr;
};

export const removeCommasNumber = (number: string | number) => {
    if (typeof number === 'string') return parseInt(number.replace(/[.,\s]/g, ''), 10);
    return number;
};

export const parseNumberi18Format = (phoneNumber: string) => {
    try {
        const number = phoneUtil.parseAndKeepRawInput(phoneNumber, Config.COUNTRY_CODE);
        return phoneUtil.format(number, PhoneNumberFormat.E164);
    } catch (e) {
        return phoneNumber;
    }
};

// Storage keys
export const adjustKeys = {
    adjust: 'adjust@app',
};

// Storage retrieve key
export const retrieveKey = (key: string) => {
    return AsyncStorage.getItem(key)
        .then((value: string | null) => {
            if (value) return JSON.parse(value);
            return null;
        })
        .catch((err: Error) => {
            reportError(err);
            return null;
        });
};

// Storage store key
export const storeKey = (key: string, value: object) => {
    return retrieveKey(key).then((data: {}) => {
        const newValue = {...data, ...value};
        return AsyncStorage.setItem(key, JSON.stringify(newValue)).catch((err: Error) => {
            reportError(err);
            return err;
        });
    });
};
