import React from 'react';
import Okra from 'okra-js';
// import {faCheckCircle, faExclamationTriangle} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import {OKRA_KEY, OKRA_CLIENT_KEY} from '../../../web/config';
import {useAnalytics} from '../../utils/analytics/analytics';
import {okraIntegration} from '../../features/profile/financialBankAccount.tsx/financialBankAccountSlice';
import ProviderCard from '../providerCard/providerCard';
import theme from '../../styles/theme';
import {APP_MESSAGES, BANK_STATEMENT_PROVIDER_OKRA, WIDGET_MESSAGES} from '../../constants/constants';
import {getPayload, OkraDataType} from './okraUtils';
import {useAppDispatch} from '../../store';
import {addMessages, showMessage} from '../../features/home/homeSlice';

const LendigoLogo = 'https://i1.wp.com/lendigo.ng/wp-content/uploads/2019/12/cropped-Lendigo-Logo-2.png?ssl=1';

interface OkraCardProps {
    getNextProvider?: (provider: string | undefined) => void;
}

const OkraCard: React.FC<OkraCardProps> = ({getNextProvider}) => {
    const dispatch = useAppDispatch();
    const {logEvent, logEventWithExtraProperties} = useAnalytics();

    // Send id to server
    const sendOkraCustomerId = async (data: OkraDataType) => {
        const result = await dispatch(okraIntegration(getPayload(data)));
        return result;
    };

    const okraStart = () => {
        logEventWithExtraProperties('tap_loanApplicationStatement_connect', {
            provider: 'okra',
        });
        const env = process.env.NODE_ENV === 'production' ? 'production' : 'production-sandbox';
        Okra.buildWithOptions({
            clientName: 'Lendigo',
            key: OKRA_KEY,
            token: OKRA_CLIENT_KEY,
            env,
            products: ['auth', 'transactions'],
            options: {},
            color: theme.colors.COLOR_PRIMARY,
            limit: '24',
            corporate: null,
            connectMessage: 'Select an account to continue',
            callback_url: 'https://partners.lendigo.ng/app/api/v1/okra/update/okra-users/records/',
            redirect_url: '}',
            logo: LendigoLogo,
            widget_success: 'Your account was successfully linked to Lendigo',
            widget_failed: 'An unknown error occurred, please try again.',
            currency: 'NGN',
            exp: '',
            success_title: 'You have successfully linked to Lendigo!',
            success_message: '',
            onSuccess(data: OkraDataType) {
                logEvent('widget_okra_success');
                const result = sendOkraCustomerId(data);
                if (isFulfilled(result)) {
                    logEvent('api_okra_success');
                    dispatch(
                        addMessages([
                            {
                                title: '',
                                message: APP_MESSAGES.BANK_CONNECTED_SUCCESS,
                                iconType: 'faCheckCircle',
                                iconColor: theme.colors.COLOR_PRIMARY,
                                iconSize: 55,
                                buttonText: 'DONE',
                                actionButton: () => {
                                    // get next message in missing loan application data
                                    dispatch(showMessage());
                                },
                            },
                        ]),
                    );
                    dispatch(showMessage());
                } else {
                    logEvent('api_okra_fail');
                    const screenMessage = APP_MESSAGES.LAST_PROVIDER_FAIL_CONNECT.replace(
                        '<<lastProviderName>>',
                        'OKRA',
                    );
                    dispatch(
                        addMessages([
                            {
                                title: 'Oops',
                                message: screenMessage,
                                iconType: 'faExclamationTriangle',
                                iconColor: theme.colors.COLOR_CRITICAL,
                                iconSize: 55,
                                buttonText: 'TRY AGAIN',
                                actionButton: () => {
                                    // get next message in missing loan application data
                                    if (getNextProvider) {
                                        getNextProvider(BANK_STATEMENT_PROVIDER_OKRA);
                                    }
                                },
                            },
                        ]),
                    );
                    dispatch(showMessage());
                }
            },
            onClose() {
                logEvent('widget_okra_exit');
            },
            onError() {
                const screenMessage = APP_MESSAGES.LAST_PROVIDER_FAIL_CONNECT.replace('<<lastProviderName>>', 'OKRA');
                dispatch(
                    addMessages([
                        {
                            title: 'Oops',
                            message: screenMessage,
                            iconType: 'faExclamationTriangle',
                            iconColor: theme.colors.COLOR_CRITICAL,
                            iconSize: 55,
                            buttonText: 'TRY AGAIN',
                            actionButton: () => {
                                // get next message in missing loan application data
                                if (getNextProvider) getNextProvider(BANK_STATEMENT_PROVIDER_OKRA);
                            },
                        },
                    ]),
                );
                dispatch(showMessage());
            },
        });
    };

    const LinkAccount = () => {
        // if (status === MATCH) {
        //     return (
        //         <ProviderCard
        //             message={WIDGET_MESSAGES.CONNECTED_SUCCESSFUL}
        //             subMessage=""
        //             onPress={() => null}
        //             extraOkraLogo
        //             messageColor={theme.colors.COLOR_PRIMARY}
        //             isConnected
        //             eventName="tap_okra_card_matched"
        //         />
        //     );
        // }
        return (
            <ProviderCard
                message={WIDGET_MESSAGES.CLICK_TO_CONNECT}
                subMessage=""
                onPress={() => okraStart()}
                extraOkraLogo
                messageColor={theme.colors.COLOR_BLACK}
                isConnected={false}
                eventName="tap_okra_card_not_matched_empty"
            />
        );
    };

    return <LinkAccount />;
};

export default OkraCard;
