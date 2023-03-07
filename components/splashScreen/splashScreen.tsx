import React from 'react';
import {View, Image} from 'react-native';
import styles from './splashScreenStyles';

const logoLendigo = require('../../assets/images/Lendigo-Logo.png');

const SplashScreen: React.FC = () => {
    return (
        <View style={styles.container}>
            <Image style={styles.image} source={logoLendigo} />
        </View>
    );
};
export default SplashScreen;
