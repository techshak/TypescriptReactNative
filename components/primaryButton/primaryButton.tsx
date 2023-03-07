import React from 'react';
import {View, Text} from 'react-native';
import theme from '../../styles/theme';
import AppTouchable from '../pressables/touchableElement';
import styles from './primaryButtonStyles';

interface PrimaryButtonPropTypes {
    title: string;
    onPress: () => void;
    disabled?: boolean;
    color?: string;
    eventName: string;
}

const PrimaryButton: React.FC<PrimaryButtonPropTypes> = ({
    disabled = false,
    title,
    onPress,
    color = theme.colors.COLOR_PRIMARY,
    eventName,
}) => (
    <AppTouchable
        onPress={onPress}
        eventName={eventName}
        style={[
            styles.container,
            {
                backgroundColor: disabled ? theme.colors.COLOR_GRAY_LIGHT : color,
            },
            styles.primaryButton,
        ]}
        disabled={disabled}
    >
        <View style={[styles.content]}>
            <Text
                style={[
                    theme.styles.buttonText,
                    styles.primaryButtonText,
                    {
                        color: disabled ? theme.colors.COLOR_GRAY_DARK : theme.colors.COLOR_WHITE,
                    },
                ]}
            >
                {title}
            </Text>
        </View>
    </AppTouchable>
);

export default PrimaryButton;
