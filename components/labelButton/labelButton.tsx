import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import styles from './labelButtonStyles';
import AppTouchable from '../pressables/touchableElement';

interface LabelButtonProps {
    title: string;
    onPress: () => void;
    disabled: boolean;
    textColor: string;
    eventName: string;
    bold?: boolean;
    underline?: boolean;
}

const LabelButton: React.FC<LabelButtonProps> = ({
    disabled,
    title,
    textColor,
    onPress,
    eventName,
    bold = false,
    underline = false,
}) => (
    <View>
        <AppTouchable style={styles.labelButton} disabled={disabled} onPress={onPress} eventName={eventName}>
            <View>
                <Text
                    style={[
                        styles.labelText,
                        {color: textColor},
                        bold ? styles.bold : null,
                        underline ? styles.underline : null,
                    ]}
                >
                    {title}
                </Text>
            </View>
        </AppTouchable>
    </View>
);

export default LabelButton;
