import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import theme from '../../styles/theme';
import styles from './bottomTabNavigationStyles';
import {HomeTabBarIcon, LoansTabBarIcon, ProfileTabBarIcon} from '../../utils/tabBarIcons';
import {
    HOME_SCREEN,
    LOANS_SCREEN,
    LOAN_ACTIVE_SCREEN,
    PROFILE_MENU_SCREEN,
    PROFILE_SCREEN,
} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import AppPressable from '../pressables/pressableElement';

interface NavTypes {
    currentTab: string;
}

const NavTabs: React.FC<NavTypes> = ({currentTab}) => {
    const navigation = useAppNavigation();
    const home = (
        <View style={theme.styles.webNavBarMenuStyle}>
            <AppPressable onPress={() => navigation.replace(HOME_SCREEN)} eventName="tap_navigate_dashboard">
                {HomeTabBarIcon(
                    currentTab === HOME_SCREEN
                        ? {color: theme.colors.COLOR_PRIMARY}
                        : {color: theme.colors.COLOR_GRAY_DARK},
                )}
                <Text style={currentTab === HOME_SCREEN ? styles.activeTabText : styles.inactiveTabText}>Home</Text>
            </AppPressable>
        </View>
    );

    const loans = (
        <View style={theme.styles.webNavBarMenuStyle}>
            <AppPressable onPress={() => navigation.replace(LOAN_ACTIVE_SCREEN)} eventName="tap_navigate_loan">
                {LoansTabBarIcon(
                    currentTab === LOANS_SCREEN
                        ? {color: theme.colors.COLOR_PRIMARY}
                        : {color: theme.colors.COLOR_GRAY_DARK},
                )}
                <Text style={currentTab === LOANS_SCREEN ? styles.activeTabText : styles.inactiveTabText}>Loans</Text>
            </AppPressable>
        </View>
    );

    const profile = (
        <View style={theme.styles.webNavBarMenuStyle}>
            <AppPressable onPress={() => navigation.replace(PROFILE_MENU_SCREEN)} eventName="tap_navigate_profile">
                {ProfileTabBarIcon(
                    currentTab === PROFILE_SCREEN
                        ? {color: theme.colors.COLOR_PRIMARY}
                        : {color: theme.colors.COLOR_GRAY_DARK},
                )}
                <Text style={currentTab === PROFILE_SCREEN ? styles.activeTabText : styles.inactiveTabText}>
                    Profile
                </Text>
            </AppPressable>
        </View>
    );

    return (
        <View style={[theme.styles.container, styles.horizontalDisplay, {minHeight: 70}]}>
            {/* // <View> */}
            {home}
            {loans}
            {profile}
        </View>
    );
};

export default NavTabs;
