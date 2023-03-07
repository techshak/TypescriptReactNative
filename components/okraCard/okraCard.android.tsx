import React from 'react';
import ProviderCard from '../providerCard/providerCard';
import theme from '../../styles/theme';
import {useAnalytics} from '../../utils/analytics/analytics';
import {MATCH, WIDGET_MESSAGES} from '../../constants/constants';
import {OKRA_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';

interface OkraProps {
    status: string;
    setConnect: (connected: boolean) => void;
    goBackAction: () => void;
}

const OkraCard: React.FC<OkraProps> = ({status, setConnect, goBackAction}) => {
    const {logEventWithExtraProperties} = useAnalytics();
    const navigation = useAppNavigation();

    const okraStart = () => {
        logEventWithExtraProperties('tap_loanApplicationStatement_connect', {
            provider: 'okra',
        });
        setConnect(true);
        navigation.navigate(OKRA_SCREEN, {goBackAction});
    };

    const LinkAccount = () => {
        if (status === MATCH) {
            return (
                <ProviderCard
                    message={WIDGET_MESSAGES.CONNECTED_SUCCESSFUL}
                    subMessage=""
                    onPress={() => null}
                    extraOkraLogo
                    messageColor={theme.colors.COLOR_PRIMARY}
                    isConnected
                    eventName="tap_okra_card_matched"
                />
            );
        }
        return (
            <ProviderCard
                message={WIDGET_MESSAGES.CLICK_TO_CONNECT}
                subMessage=""
                onPress={okraStart}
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
