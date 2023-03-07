import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
// import {faHeadset} from '@fortawesome/free-solid-svg-icons';
import styles from './contactSupportButtonStyles';
import theme from '../../styles/theme';
import Icon from '../icon/icon';
import {useAnalytics} from '../../utils/analytics/analytics';
import AppTouchable from '../pressables/touchableElement';

interface ContactSupportButtonProps {
    onPress: () => void;
    text: string;
    hasIcon: boolean;
    eventName: string;
}

const ContactSupportButton: React.FC<ContactSupportButtonProps> = ({onPress, text, hasIcon, eventName}) => {
    const {logEvent} = useAnalytics();

    const onPressLocal = () => {
        logEvent(eventName);
        onPress();
    };
    return (
        <View>
            <AppTouchable style={styles.labelButton} eventName={eventName} onPress={onPressLocal}>
                <View style={[theme.styles.flexOneRow, {alignContent: 'center'}]}>
                    {hasIcon && <Icon name={'faHeadset'} size={20} color={theme.colors.COLOR_PRIMARY} />}
                    <Text style={styles.labelText}>{text}</Text>
                </View>
            </AppTouchable>
        </View>
    );
};

export default ContactSupportButton;
