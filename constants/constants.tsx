import {Platform} from 'react-native';
import Config from 'react-native-config';
import {Fonts} from 'react-native-paper/lib/typescript/types';
import {VER_NAME} from '../../web/config';

// App Version Patch
export const VERSION_PATCH = 12;

// App Version
export const APP_VERSION =
    Platform.OS === 'web' ? `${VER_NAME}.${VERSION_PATCH}` : `${Config.VER_NAME}.${VERSION_PATCH}`;

// Style
export const TAB_ICON_SIZE = 25;
export const BUTTON_WIDTH = '91%';
export const BREAK_POINT_WIDTH = 800;

// Naira symbol
export const NAIRA_SYMBOL = '\u20A6';
export const FONT_FAMILY = Platform.OS === 'web' ? 'Noto Sans' : 'NotoSans';

type FontPlatformConfig = {
    web: Fonts;
    ios: Fonts;
    android: Fonts;
};

export const FONT_CONFIG: FontPlatformConfig = {
    web: {
        regular: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        medium: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        light: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        thin: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
    },
    ios: {
        regular: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        medium: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        light: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        thin: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
    },
    android: {
        regular: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        medium: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        light: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
        thin: {
            fontFamily: FONT_FAMILY,
            fontWeight: 'normal',
        },
    },
};

// Text messages
export const DEFAULT_ERROR_MESSAGE = 'There was an error.';

// Loan Application
export const DEFAULT_LOAN_VALUE = 500000;
export const LOAN_AMOUNT_STEP = 100000;
export const MINIMUM_LOAN_VALUE = 100000;
export const MAXIMUM_LOAN_VALUE = 10000000;

// store link
export const PLAY_STORE_URL =
    Platform.OS === 'web'
        ? 'https://play.google.com/store/apps/details?id=com.lendigo.app'
        : 'market://details?id=com.lendigo.app';

// Bank statement providers
export const BANK_STATEMENT_PROVIDER_OKRA = 'PROVIDER_OKRA';
export const BANK_STATEMENT_PROVIDER_MONO = 'PROVIDER_MONO';
export const BANK_STATEMENT_MANUAL = 'MANUAL_STATEMENT';
export const BANK_STATEMENT_PROVIDER_SUPPORT = 'PROVIDER_SUPPORT';
export const BANK_STATEMENT_PROVIDER_SKIP = 'PROVIDER_SKIP';

// app provider messages
export const APP_MESSAGES = {
    BANK_CONNECTED_SUCCESS: 'Account connected successfully.',
    LAST_PROVIDER_FAIL_CONNECT: `We could not connect you with <<lastProviderName>>. Dont worry, we will provide another way for you to connect.`,
    PRIMARY_BANK_NOT_SUPPORTED:
        'You may be unable to submit your bank statement now because your primary bank account is not supported. Kindly add another primary account of a supported bank or contact us for support.',
    CONNECTION_PROVIDER_TIMEOUT:
        'It’s taking too long to connect with your bank to get your statement at the moment. Kindly try again in a few minutes. Feel free to contact us for support.',
    TRY_NEXT_PROVIDER: `We are unable to connect with your bank through <<lastProviderName>> to get your statement at the moment. Kindly use <<nextProviderName>> to securely provide your statement. Feel free to contact us for support.`,
    TRY_AGAIN_PROVIDER:
        'We are unable to connect with your bank to get your statement at the moment. Kindly try again in a few minutes. Feel free to contact us for support.',
    WRONG_ACCOUNT_CONNECTED:
        'You have connected a different account from your primary bank account. Please, make sure you connect to your primary bank account.',
    JUMIA_BANK_STATEMENTS_PARTNER: 'We will contact you as soon as we review your application.',
    JUMIA_OFFER_LETTER_PARTNER: 'In order for us to proceed, please accept the offer letter in Jumia as well.',
};

// provider status
export const NO_MATCH = 'NO_MATCH';
export const MATCH = 'MATCH';
export const EMPTY = 'EMPTY';

// provider widget messages
export const WIDGET_MESSAGES = {
    CONNECTED_SUCCESSFUL: 'Your primary bank has been connected successfully',
    CLICK_TO_CONNECT: 'Click here to connect your primary bank account',
};

export const LOAN_TERMS_WEBSITE_URL = 'https://lendigo.ng/get-to-know-our-loan-terms/';
