import React from 'react';
import {View} from 'react-native';
// import Config from 'react-native-config';
// import OkraView from 'react-native-okra';
// import {faCheckCircle, faExclamationTriangle} from '@fortawesome/free-solid-svg-icons';
// import {isFulfilled} from '@reduxjs/toolkit';
// import theme from '../../styles/theme';
// import {useAnalytics} from '../../utils/analytics/analytics';
// import {changeProvider, okraIntegration} from '../../features/profile/financialBankAccount.tsx/financialBankAccountSlice';
// import {APP_MESSAGES} from '../../constants/constants';
// import {LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN} from '../../constants/screenConstants';
// import {getPayload, OkraDataType} from './okraUtils';
// import useAppNavigation from '../../hooks/useAppNavigation';
// import {useAppDispatch} from '../../store';
// import { addMessages, showMessage } from '../../features/home/homeSlice';
// import {BANK_STATEMENT_PROVIDER_OKRA} from '../../constants/constants'

// const LendigoLogo = 'https://i1.wp.com/lendigo.ng/wp-content/uploads/2019/12/cropped-Lendigo-Logo-2.png?ssl=1';

const Okra: React.FC = () => {
    // const dispatch = useAppDispatch();
    // const navigation = useAppNavigation();
    // const {logEvent} = useAnalytics();

    // const okraOptions = {
    //     clientName: 'Lendigo',
    //     key: Config.OKRA_KEY,
    //     token: Config.OKRA_CLIENT_KEY,
    //     env: Config.PRODUCTION === 'true' ? 'production' : 'production-sandbox',
    //     products: ['auth', 'transactions'],
    //     options: {},
    //     color: theme.colors.COLOR_PRIMARY,
    //     limit: '24',
    //     corporate: null,
    //     connectMessage: 'Select an account to continue',
    //     callback_url: 'https://partners.lendigo.ng/app/api/v1/okra/update/okra-users/records/',
    //     redirect_url: '}',
    //     logo: LendigoLogo,
    //     widget_success: 'Your account was successfully linked to Lendigo',
    //     widget_failed: 'An unknown error occurred, please try again.',
    //     currency: 'NGN',
    //     exp: '',
    //     success_title: 'You have successfully linked to Lendigo!',
    //     success_message: '',
    // };

    // const onSuccessHelper = async (data: OkraDataType) => {
    //     logEvent('widget_okra_success');
    //     const result = await dispatch(okraIntegration(getPayload(data)));

    //     if (isFulfilled(result)) {
    //         logEvent('api_okra_success');
    //         dispatch(addMessages([{
    //             title: '',
    //             message: APP_MESSAGES.BANK_CONNECTED_SUCCESS,
    //             iconType: faCheckCircle,
    //             iconColor: theme.colors.COLOR_PRIMARY,
    //             iconSize: 55,
    //             buttonText: 'DONE',
    //             actionButton: () => {
    //                 // get next message in missing loan application data
    //                 dispatch(showMessage())
    //             }
    //         }]))
    //         dispatch(showMessage())
    //     } else {
    //         logEvent('api_okra_fail');
    //         await dispatch(changeProvider({provider: BANK_STATEMENT_PROVIDER_OKRA}));
    //         const screenMessage = APP_MESSAGES.LAST_PROVIDER_FAIL_CONNECT.replace('<<lastProviderName>>', 'OKRA');
    //         dispatch(addMessages([{
    //             title: 'Oops',
    //             message: screenMessage,
    //             iconType: faExclamationTriangle,
    //             iconColor: theme.colors.COLOR_CRITICAL,
    //             iconSize: 55,
    //             buttonText: 'TRY AGAIN',
    //         }]))
    //         dispatch(showMessage())
    //     }
    // };

    // const onErrorHelper = async () => {
    //     logEvent('widget_okra_error');
    //     await dispatch(changeProvider({provider: BANK_STATEMENT_PROVIDER_OKRA}}));
    //     const screenMessage = APP_MESSAGES.LAST_PROVIDER_FAIL_CONNECT.replace('<<lastProviderName>>', 'OKRA');
    //     dispatch(addMessages([{
    //         title: 'Oops',
    //         message: screenMessage,
    //         iconType: faExclamationTriangle,
    //         iconColor: theme.colors.COLOR_CRITICAL,
    //         iconSize: 55,
    //         buttonText: 'TRY AGAIN',
    //     }]))
    //     dispatch(showMessage())
    // };

    return (
        <View>Missing okra Update</View>
        // <OkraView
        //     okraOptions={okraOptions}
        //     onClose={() => {
        //         logEvent('widget_okra_exit');
        //         navigation.navigate(LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN);
        //     }}
        //     onSuccess={onSuccessHelper}
        //     onError={onErrorHelper}
        // />
    );
};

export default Okra;
