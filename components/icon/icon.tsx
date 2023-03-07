import React from 'react';
import {SvgXml} from 'react-native-svg';
import {TAB_ICON_SIZE} from '../../constants/constants';
import IconsSVG, {LOGOUT_ICON} from './svgIcons';

interface TitleTextProps {
    size?: number;
    name: string;
    color?: string;
    fill?: string
    rotation?: number;
}

const Icon: React.FC<TitleTextProps> = ({
    size = TAB_ICON_SIZE,
    color = undefined,
    fill = undefined,
    name,
    rotation = 0,
}) => {
    let xml = IconsSVG[name];

    if (!xml) {
        xml = IconsSVG[LOGOUT_ICON];
    }

    return <SvgXml xml={xml} fill={fill} color={color} width={size} rotation={rotation} />;
};

export default Icon;
