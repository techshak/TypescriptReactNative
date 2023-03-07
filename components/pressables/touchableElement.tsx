import React, {ReactNode} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {TouchableRipple} from 'react-native-paper';
import {useAnalytics} from '../../utils/analytics/analytics';

interface PressableProps {
    onPress: () => void;
    style?: StyleProp<ViewStyle> | StyleProp<ViewStyle>[];
    eventName: string;
    disabled?: boolean;
    children: ReactNode;
}

const AppTouchable: React.FC<PressableProps> = ({onPress, style, eventName, children, disabled = false}) => {
    const {logEvent} = useAnalytics();

    const onPressLocal = () => {
        logEvent(eventName);
        onPress();
    };

    return (
        <TouchableRipple onPress={onPressLocal} style={style} disabled={disabled}>
            {children}
        </TouchableRipple>
    );
};

export default AppTouchable;
