import React from 'react';
import {View} from 'react-native';
import {TAB_ICON_SIZE} from '../constants/constants';
import {HOME_ICON, LOAN_ICON, PROFILE_ICON} from '../components/icon/svgIcons';
import Icon from '../components/icon/icon';

type IconProps = {
    color: string;
};

const GetIcon = (name: string, color: string) => {
    return (
        <View
            style={{
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <Icon name={name} size={TAB_ICON_SIZE} fill={color} color={color} />
        </View>
    );
};

const HomeTabBarIcon: React.FC<IconProps> = ({color}) => {
    return GetIcon(HOME_ICON, color);
};

const LoansTabBarIcon: React.FC<IconProps> = ({color}) => {
    return GetIcon(LOAN_ICON, color);
};

const ProfileTabBarIcon: React.FC<IconProps> = ({color}) => {
    return GetIcon(PROFILE_ICON, color);
};

export {HomeTabBarIcon, LoansTabBarIcon, ProfileTabBarIcon};
