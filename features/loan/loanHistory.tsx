import React, {useEffect, useState} from 'react';
import {View, Platform} from 'react-native';
// import {faInfo} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import LinkInline from '../../components/linkInline/linkInline';
import LabelButton from '../../components/labelButton/labelButton';
import {getHistoryLoansData, LoanHistoryData} from './loanSlice';
import {formatNumber} from '../../utils/utils';
import {NAIRA_SYMBOL} from '../../constants/constants';
import {LOANS_SCREEN, LOAN_ACTIVE_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import {useAppDispatch} from '../../store';
import NewBox from '../../components/box/newBox';
import NavContainer from '../../components/navContainer/navContainer';

const applyImg = require('../../assets/images/Doc-Lendigo.png');

const LoanHistory: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();
    const [loanHistory, setLoanHistory] = useState<LoanHistoryData[]>([]);

    const getData = async () => {
        const result = await dispatch(getHistoryLoansData());
        if (isFulfilled(result)) {
            setLoanHistory(result.payload);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    return (
        <NavContainer currentTab={LOANS_SCREEN}>
            <View style={theme.styles.radiusContainer}>
                {Platform.OS === 'web' ? (
                    <View>
                        <View>
                            <View style={[theme.styles.tabWrapper]}>
                                <View style={[theme.styles.verticalSpace, theme.styles.tabInactiveContentStyle]}>
                                    <LabelButton
                                        disabled={false}
                                        title="ACTIVE"
                                        onPress={() => navigation.navigate(LOAN_ACTIVE_SCREEN)}
                                        textColor={theme.colors.COLOR_GRAY}
                                        eventName="tap_loanHistory_loan"
                                    />
                                </View>
                                <View style={[theme.styles.verticalSpace, theme.styles.tabActiveContentStyle]}>
                                    <LabelButton
                                        disabled
                                        title="HISTORY"
                                        onPress={() => {}}
                                        textColor={theme.colors.COLOR_PRIMARY}
                                        eventName="tap_loan_loanHistory"
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                ) : null}
                {loanHistory.length > 0 ? (
                    <View>
                        {loanHistory.map((row: LoanHistoryData) => {
                            return (
                                <LinkInline
                                    key={row.id}
                                    id={row.id}
                                    iconName={'faInfo'}
                                    title={`${NAIRA_SYMBOL}${formatNumber(row.amount)} ${row.status} on ${row.date}`}
                                    eventName=""
                                />
                            );
                        })}
                    </View>
                ) : (
                    <NewBox
                        btn={false}
                        srcImg={applyImg}
                        action={() => {}}
                        title="No loan history"
                        textArea=""
                        display
                    />
                )}
            </View>
        </NavContainer>
    );
};

export default LoanHistory;
