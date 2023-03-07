import React from 'react';
import {MonoProvider, useMonoConnect} from '@mono.co/connect-react-native';
import Config from 'react-native-config';
// import {faCheckCircle} from '@fortawesome/free-solid-svg-icons';
import {useAnalytics} from '../../utils/analytics/analytics';
import {monoIntegration} from '../../features/profile/financialBankAccount.tsx/financialBankAccountSlice';
import ProviderCard from '../providerCard/providerCard';
import theme from '../../styles/theme';
import {APP_MESSAGES, MATCH, WIDGET_MESSAGES} from '../../constants/constants';
import {useAppDispatch} from '../../store';
import {addMessages} from '../../features/home/homeSlice';

interface MonoProps {
    status: string;
    setConnect: (connected: boolean) => void;
}

const MonoCard: React.FC<MonoProps> = ({status, setConnect}) => {
    const dispatch = useAppDispatch();
    const {logEvent, logEventWithExtraProperties} = useAnalytics();

    const monoConnectOpen = (init: () => void) => {
        logEventWithExtraProperties('tap_loanApplicationStatement_connect', {
            provider: 'mono',
        });
        // This is a mono thing, while there is no react-native web need use it
        init();
    };

    const LinkAccount = () => {
        const {init} = useMonoConnect();
        if (status === MATCH) {
            return (
                <ProviderCard
                    message={WIDGET_MESSAGES.CONNECTED_SUCCESSFUL}
                    subMessage=""
                    onPress={() => null}
                    extraMonoLogo
                    messageColor={theme.colors.COLOR_PRIMARY}
                    isConnected
                    eventName="tap_mono_card_matched"
                />
            );
        }
        return (
            <ProviderCard
                message={WIDGET_MESSAGES.CLICK_TO_CONNECT}
                subMessage=""
                onPress={() => monoConnectOpen(init)}
                extraMonoLogo
                messageColor={theme.colors.COLOR_BLACK}
                isConnected={false}
                eventName="tap_mono_card_no_matched_empty"
            />
        );
    };

    return (
        <MonoProvider
            publicKey={Config.MONO_KEY}
            onClose={() => {
                logEvent('widget_mono_exit');
            }}
            onEvent={() => null}
            onSuccess={(data: {id: string}) => {
                const code = data.id;
                logEvent('widget_mono_success');
                setConnect(true);
                dispatch(monoIntegration({mono_token: code}));
                dispatch(
                    addMessages([
                        {
                            title: '',
                            message: APP_MESSAGES.BANK_CONNECTED_SUCCESS,
                            iconType: 'faCheckCircle',
                            iconColor: theme.colors.COLOR_PRIMARY,
                            iconSize: 55,
                            buttonText: 'DONE',
                            hasLogo: false,
                        },
                    ]),
                );
            }}
        >
            <LinkAccount />
        </MonoProvider>
    );
};

export default MonoCard;
