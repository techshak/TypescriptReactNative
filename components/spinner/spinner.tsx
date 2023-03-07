import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import theme from '../../styles/theme';

import style from './spinnerStyles';

const Spinner: React.FC = () => (
    <View style={[style.container]}>
        <ActivityIndicator size="large" color={theme.colors.COLOR_PRIMARY} />
    </View>
);

export default Spinner;
