import React, {ReactNode} from 'react';
import {Pressable, StyleProp, ViewStyle} from 'react-native';
import {useAnalytics} from '../../utils/analytics/analytics';

interface PressableProps {
    onPress: () => void;
    style?: StyleProp<ViewStyle> | StyleProp<ViewStyle>[];
    eventName: string;
    children: ReactNode;
}

const AppPressable: React.FC<PressableProps> = ({onPress, style, eventName, children}) => {
    const {logEvent} = useAnalytics();

    const onPressLocal = () => {
        logEvent(eventName);
        onPress();
    };

    return (
        <Pressable onPress={onPressLocal} style={style}>
            {children}
        </Pressable>
    );
};

export default AppPressable;
