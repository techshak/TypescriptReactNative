import React from 'react';
import {View, Image} from 'react-native';
import {Text} from 'react-native-paper';
import theme from '../../styles/theme';
import styles from './warningCardStyles';
import Icon from '../icon/icon';
import AppTouchable from '../pressables/touchableElement';
// import { IconProp } from "@fortawesome/fontawesome-svg-core";

const logoMono = require('../../assets/images/powered_mono.png');
const logoOkra = require('../../assets/images/okra_logo.png');

interface WarningCardProps {
    message: string;
    subMessage: string;
    iconName: string;
    onPress: () => void;
    extraMonoLogo?: boolean;
    extraOkraLogo?: boolean;
    messageColor: string;
    eventName: string;
}

const WarningCard: React.FC<WarningCardProps> = ({
    message,
    subMessage,
    iconName,
    extraMonoLogo = false,
    extraOkraLogo = false,
    messageColor,
    onPress,
    eventName,
}) => (
    <View style={styles.cardBackground}>
        <AppTouchable style={styles.size} onPress={onPress} eventName={eventName}>
            <View style={theme.styles.flexOneRow}>
                <View style={styles.imageContainer}>
                    <Icon name={iconName} size={25} />
                </View>
                <View style={theme.styles.flexThreeColumn}>
                    <View style={styles.messageContainer}>
                        <View style={styles.messageContainerSpacing}>
                            <Text style={[styles.text, {color: messageColor}]}>{message}</Text>
                            <Text style={styles.subMessageText}>{subMessage}</Text>
                            <View style={theme.styles.flexRow}>
                                {!!extraMonoLogo && (
                                    <Image
                                        source={logoMono}
                                        style={[theme.styles.monoLogoStyle, theme.styles.flexOne]}
                                    />
                                )}
                                {!!extraOkraLogo && (
                                    <View style={[theme.styles.flexOne, theme.styles.flexRow]}>
                                        <Text style={[theme.styles.otherTextStyle, styles.poweredMessage]}>
                                            {'Powered with '}
                                        </Text>
                                        <Image
                                            source={logoOkra}
                                            style={[theme.styles.okraLogoStyle, theme.styles.flexOne]}
                                        />
                                    </View>
                                )}
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </AppTouchable>
    </View>
);

export default WarningCard;
