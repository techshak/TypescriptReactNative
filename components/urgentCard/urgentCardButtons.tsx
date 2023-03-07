import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import theme from '../../styles/theme';
import styles from './urgentCardStyles';
import AppTouchable from '../pressables/touchableElement';
import useAppNavigation from '../../hooks/useAppNavigation';

interface MissingFieldsButtonProps {
    missingField: string;
    screen: string;
    buttonText?: string;
}

const MissingFieldButton: React.FC<MissingFieldsButtonProps> = ({
    missingField,
    screen,
    buttonText = '',
}: MissingFieldsButtonProps) => {
    const navigation = useAppNavigation();
    return (
        <View style={[styles.buttonContainer, theme.styles.verticalSpace]}>
            <AppTouchable
                style={styles.primaryButton}
                eventName={`tap_${missingField}_button`}
                onPress={() => {
                    navigation.navigate(screen);
                }}
            >
                <View style={[styles.buttonContent]}>
                    {buttonText ? (
                        <Text style={[styles.urgentButtonText, styles.primaryButtonText]}>{buttonText}</Text>
                    ) : (
                        <Text style={[styles.urgentButtonText, styles.primaryButtonText]}>
                            {
                                // eslint-disable-next-line
                                `Fill ${missingField.replace(/\_/g, ' ')}`
                            }
                        </Text>
                    )}
                </View>
            </AppTouchable>
        </View>
    );
};

export default MissingFieldButton;
