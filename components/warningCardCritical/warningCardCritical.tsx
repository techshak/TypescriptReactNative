import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
// import {faExclamationCircle} from '@fortawesome/free-solid-svg-icons';
import theme from '../../styles/theme';
import styles from './warningCardCriticalStyles';
import Icon from '../icon/icon';
import AppTouchable from '../pressables/touchableElement';

interface WarningCardCriticalProps {
    message: string;
    subMessage: string;
    onPress: () => void;
    eventName: string;
}

const WarningCardCritical: React.FC<WarningCardCriticalProps> = ({message, subMessage, onPress, eventName}) => (
    <View style={[styles.container, styles.red]}>
        <AppTouchable style={styles.size} onPress={onPress} eventName={eventName}>
            <View style={theme.styles.flexOneRow}>
                <View style={styles.imageContainer}>
                    <Icon size={24} icon={'faExclamationCircle'} color={theme.colors.COLOR_CRITICAL} />
                </View>
                <View style={theme.styles.flexThreeColumn}>
                    <View style={styles.messageContainer}>
                        <View style={styles.messageContainerSpacing}>
                            <Text style={styles.text}>{message}</Text>
                            <Text style={styles.subMessageText}>{subMessage}</Text>
                        </View>
                    </View>
                </View>
            </View>
        </AppTouchable>
    </View>
);

export default WarningCardCritical;
