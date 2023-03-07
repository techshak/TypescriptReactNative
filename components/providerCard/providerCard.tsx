import React from 'react';
import {View, Image, Platform, Dimensions} from 'react-native';
import {Text} from 'react-native-paper';
import {BREAK_POINT_WIDTH} from '../../constants/constants';
import theme from '../../styles/theme';
import AppTouchable from '../pressables/touchableElement';
import styles from './providerCardStyles';

const screenWidth = Dimensions.get('screen').width;
const logoMono = require('../../assets/images/logo-mono.png');
const logoOkra = require('../../assets/images/okra_logo.png');

interface ProviderCardProps {
    message: string;
    subMessage: string;
    onPress: () => void;
    extraMonoLogo?: boolean;
    extraOkraLogo?: boolean;
    messageColor: string;
    isConnected: boolean;
    eventName: string;
}

const ProviderCard: React.FC<ProviderCardProps> = ({
    message,
    subMessage,
    extraMonoLogo = false,
    extraOkraLogo = false,
    messageColor,
    onPress,
    isConnected,
    eventName,
}) => {
    return (
        <View
            style={[
                styles.cardBackground,
                {
                    borderStyle: isConnected ? 'solid' : 'dashed',
                    borderColor: isConnected ? theme.colors.COLOR_PRIMARY : theme.colors.COLOR_GRAY,
                    borderWidth: isConnected ? 1.6 : 0.6,
                },
            ]}
        >
            <AppTouchable style={styles.size} onPress={onPress} eventName={eventName}>
                <View style={theme.styles.flexOneRow}>
                    <View style={styles.imageContainer}>
                        {!!extraMonoLogo && (
                            <Image
                                source={logoMono}
                                style={[theme.styles.monoPaymentLogoStyle, theme.styles.flexOne]}
                            />
                        )}
                        {!!extraOkraLogo && (
                            <Image
                                source={logoOkra}
                                style={[theme.styles.okraPaymentLogoStyle, theme.styles.flexOne]}
                            />
                        )}
                    </View>
                    <View style={theme.styles.flexThreeColumn}>
                        <View style={styles.messageContainer}>
                            <View style={styles.messageContainerSpacing}>
                                <Text style={[styles.text, {color: messageColor}]}>{message}</Text>
                                <Text style={styles.subMessageText}>{subMessage}</Text>
                            </View>
                        </View>
                    </View>
                    {!isConnected && Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH && (
                        <View style={styles.cardConnectBackground}>
                            <AppTouchable onPress={onPress} eventName={eventName}>
                                <View style={styles.connectButtonContainer}>
                                    <Text style={styles.primaryExtraText}>Connect</Text>
                                </View>
                            </AppTouchable>
                        </View>
                    )}
                </View>
            </AppTouchable>
        </View>
    );
};

export default ProviderCard;
