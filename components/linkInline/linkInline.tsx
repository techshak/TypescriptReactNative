import React from 'react';
import {View} from 'react-native';
import styles from './linkInlineStyles';
import {useAnalytics} from '../../utils/analytics/analytics';
import AppPressable from '../pressables/pressableElement';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';
import {RIGHT_VECTOR_ICON} from '../icon/svgIcons';
import Icon from '../icon/icon';

interface LinkInlineProps {
    id: string;
    iconName: string;
    onPress?: () => void;
    pressable?: boolean;
    title: string;
    iconSize?: number;
    eventName: string;
    rightIcon?: boolean;
    selected?: boolean;
    subMenu?: boolean;
}

const LinkInline: React.FC<LinkInlineProps> = ({
    id,
    iconName,
    onPress = () => {},
    title,
    pressable = false,
    eventName,
    rightIcon = false,
    selected = false,
    subMenu = false,
}) => {
    const {logEvent} = useAnalytics();

    const onPressLocal = () => {
        logEvent(eventName);
        onPress();
    };
    const content = (
        <View style={styles.container}>
            <View style={[{paddingTop: 3}, styles.iconMargin]}>
                <Icon name={iconName} size={40} />
            </View>
            <View style={subMenu ? styles.subProfileText : styles.profileText}>
                <Title text={title} titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle />
            </View>
            {rightIcon && (
                <View style={[styles.iconMargin, {justifyContent: 'center'}]}>
                    <Icon name={RIGHT_VECTOR_ICON} rotation={selected ? 270 : 0} />
                </View>
            )}
        </View>
    );
    const linkable = () => {
        if (pressable) {
            return (
                <AppPressable key={id} onPress={onPressLocal} eventName={eventName}>
                    {content}
                </AppPressable>
            );
        }
        return <View key={id}>{content}</View>;
    };

    return linkable();
};

export default LinkInline;
