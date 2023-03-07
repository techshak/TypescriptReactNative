import React from 'react';
import {View} from 'react-native';
import WarningCardCritical from '../warningCardCritical/warningCardCritical';
import {RECOVER_PASSWORD_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';

interface WarningEmailProps {
    error: string | null;
}

export const EmailDuplicated: React.FC<WarningEmailProps> = ({error}) => {
    const navigation = useAppNavigation();

    if (error === '1') {
        return (
            <WarningCardCritical
                message="Email is already registered."
                subMessage="You can access your account by LOGIN. If you forgot your Password, we can help you to RECOVER PASSWORD"
                onPress={() => navigation.navigate(RECOVER_PASSWORD_SCREEN)}
                eventName="tap_event_warning_recoverPassword"
            />
        );
    }
    return <View />;
};
