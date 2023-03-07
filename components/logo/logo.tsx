import React from 'react';
import {Image, Dimensions} from 'react-native';
import styles from './logoStyles';

interface LogoProps {
    fixedSize?: boolean;
}

const logoLendigo = require('../../assets/images/Lendigo-Logo.png');

const Logo: React.FC<LogoProps> = ({fixedSize = false}) => {
    const screenWidth = Dimensions.get('window').width;
    let container = <Image source={logoLendigo} style={[styles.logo, {width: 126}]} />;
    if (screenWidth >= 800 || fixedSize) {
        container = <Image source={logoLendigo} style={[styles.logo, {width: 180}]} />;
    }
    return container;
};

export default Logo;
