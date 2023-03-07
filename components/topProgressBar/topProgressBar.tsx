import React from 'react';
import {View} from 'react-native';
import theme from '../../styles/theme';

import styles from './topProgressBarStyles';

interface TopProgressBarProps {
    progress?: boolean;
}

const TopProgressBar: React.FC<TopProgressBarProps> = ({progress = false}) => (
    <View style={styles.topBarBackgroundColor}>
        <View
            style={[
                styles.rectangleShapeView,
                {
                    backgroundColor: progress === true ? theme.colors.COLOR_BLUE : theme.colors.COLOR_BLUE_LIGHT,
                },
            ]}
        />
    </View>
);

export default TopProgressBar;
