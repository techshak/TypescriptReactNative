import React from 'react';
// @ts-ignore
import MonoConnect from '@mono.co/connect.js';
// import {faCheckCircle, faExclamationTriangle} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import ProviderCard from '../providerCard/providerCard';
import {monoIntegration} from '../../features/profile/financialBankAccount.tsx/financialBankAccountSlice';
import {useAnalytics} from '../../utils/analytics/analytics';
import {MONO_KEY} from '../../../web/config';
import theme from '../../styles/theme';
import {APP_MESSAGES, BANK_STATEMENT_PROVIDER_MONO, WIDGET_MESSAGES} from '../../constants/constants';
import {useAppDispatch} from '../../store';
import {addMessages, showMessage} from '../../features/home/homeSlice';

interface MonoCardProps {
    getNextProvider?: (provider: string | undefined) => void;
}

const MonoCard: React.FC<MonoCardProps> = ({getNextProvider}) => {
    const dispatch = useAppDispatch();
    const {logEvent, logEventWithExtraProperties} = useAnalytics();

    // SUBMIT MONO DATA
    const submitForm = async (mono_token: string) => {
        const result = await dispatch(monoIntegration({mono_token}));
        if (isFulfilled(result)) {
            logEvent('api_mono_success');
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
                            dispatch(showMessage());
                        },
                    },
                ]),
            );
            dispatch(showMessage());
        } else {
            logEvent('api_mono_fail');
            const screenMessage = APP_MESSAGES.LAST_PROVIDER_FAIL_CONNECT.replace('<<lastProviderName>>', 'MONO');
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
                            if (getNextProvider) {
                                getNextProvider(BANK_STATEMENT_PROVIDER_MONO);
                            }
                        },
                    },
                ]),
            );
            dispatch(showMessage());
        }
    };

    const monoInstance = new MonoConnect({
        onClose: () => logEvent('widget_mono_exit'),
        onLoad: () => logEvent('widget_mono_enter'),
        onSuccess: (code_obj: {code: string}) => submitForm(code_obj.code),
        key: MONO_KEY,
    });
    monoInstance.setup();

    const monoConnectOpen = () => {
        logEventWithExtraProperties('tap_loanApplicationStatement_connect', {
            provider: 'mono',
        });
        // This is a mono thing, while there is no react-native web need use it
        monoInstance.open(); // nosemgrep
    };

    // if (status === MATCH) {
    //     return (
    //         <ProviderCard
    //             message={WIDGET_MESSAGES.CONNECTED_SUCCESSFUL}
    //             subMessage=""
    //             onPress={() => null}
    //             extraMonoLogo
    //             messageColor={theme.colors.COLOR_PRIMARY}
    //             isConnected
    //             eventName="tap_mono_card_matched"
    //         />
    //     );
    // }
    return (
        <ProviderCard
            message={WIDGET_MESSAGES.CLICK_TO_CONNECT}
            subMessage=""
            onPress={() => monoConnectOpen()}
            extraMonoLogo
            messageColor={theme.colors.COLOR_BLACK}
            isConnected={false}
            eventName="tap_mono_card_no_matched_empty"
        />
    );
};

export default MonoCard;
