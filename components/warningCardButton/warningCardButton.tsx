import React from 'react';
import {View} from 'react-native';
import theme from '../../styles/theme';
import styles from './warningCardButtonStyles';
// import Icon from '../icon/icon';
import AppTouchable from '../pressables/touchableElement';
// import { IconProp } from "@fortawesome/fontawesome-svg-core";
import Title, { TEXT_TYPE_SUBTITLE } from '../title/title';

interface WarningButtonCardProps {
    headline: string;
    message: string;
    iconName: string;
    onPress: () => void;
    eventName: string;
}

const WarningButtonCard: React.FC<WarningButtonCardProps> = ({
    headline,
    message,
    // iconName,
    onPress,
    eventName,
}) => (
    <AppTouchable style={styles.primaryButton} onPress={onPress} eventName={eventName}>
        <View style={[styles.container, styles.cardBackground]}>
            <View style={theme.styles.flexOne}>
                <View style={theme.styles.flexOneRow}>
                    {/* <Icon name={iconName} size={24} /> */}
                    {/* <View style={styles.flexTopFive}> */}
                        {/* <Text style={styles.text}>{headline}</Text> */}
                        <Title text={headline} titleType={TEXT_TYPE_SUBTITLE} bold biggerSubtitle otherColor={theme.colors.COLOR_GRAY_DARK}/>
                    {/* </View> */}
                </View>
                <View style={styles.flexThreeStart}>
                    {/* <Text style={styles.subMessageText}>{message}</Text> */}
                    <Title text={message} titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle otherColor={theme.colors.COLOR_GRAY_DARK}/>
                </View>
                {/* {buttontext && (
                    <View style={[styles.buttonContainer, styles.buttonBorder]}>
                        
                            <View style={[styles.buttonContent]}>
                                <Text style={[styles.warningButtonText, styles.primaryButtonText]}>{buttontext}</Text>
                            </View>
                        
                    </View>
                )} */}
            </View>
        </View>
    </AppTouchable>
);

export default WarningButtonCard;
