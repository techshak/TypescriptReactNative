import React from 'react';
import {createMaterialBottomTabNavigator} from '@react-navigation/material-bottom-tabs';
// **Loan Screens
import LoanActive from '../../features/loan/loanActive';
import LoanHistory from '../../features/loan/loanHistory';

const BottomTab = createMaterialBottomTabNavigator();

const LoansTabNavigator = () => (
    <BottomTab.Navigator
        barStyle={{
            display: 'none',
        }}
    >
        <BottomTab.Screen name="LoanActive" component={LoanActive} options={{title: 'Active Loan'}} />
        <BottomTab.Screen name="LoanHistory" component={LoanHistory} options={{title: 'History'}} />
    </BottomTab.Navigator>
);

export default LoansTabNavigator;
