import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';

// **Loan Screens
import LoanActive from '../../features/loan/loanActive';
import LoanHistory from '../../features/loan/loanHistory';

const TopTab = createMaterialTopTabNavigator();

// Loans tab navigator
const LoansTabNavigator = () => (
    <TopTab.Navigator>
        <TopTab.Screen name="LoanActive" component={LoanActive} options={{title: 'Active Loan'}} />
        <TopTab.Screen name="LoanHistory" component={LoanHistory} options={{title: 'History'}} />
    </TopTab.Navigator>
);

export default LoansTabNavigator;
