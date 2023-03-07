import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

// **Loan Screens
import LoanActive from '../../features/loan/loanActive';
import LoanHistory from '../../features/loan/loanHistory';
import colors from '../../styles/colors';

const TopTab = createMaterialTopTabNavigator();

// Loans tab navigator
const LoansTabNavigator = () => (
    <TopTab.Navigator
        tabBarOptions={{
            activeTintColor: colors.COLOR_GRAY_DARK,
            inactiveTintColor: colors.COLOR_GRAY,
        }}
    >
        <TopTab.Screen name="LoanActive" component={LoanActive} options={{title: 'Active Loan'}} />
        <TopTab.Screen name="LoanHistory" component={LoanHistory} options={{title: 'History'}} />
    </TopTab.Navigator>
);

export default LoansTabNavigator;
