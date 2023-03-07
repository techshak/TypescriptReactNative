import React from 'react';
import {View, Platform} from 'react-native';
import theme from '../../styles/theme';
import CircularGraph from '../../components/circularGraph/circularGraph';
import InstallmentRows from '../../components/installmentRows/installmentRows';
import {Installment} from '../home/homeSlice';
import styles from './loanStyles';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import LabelButton from '../../components/labelButton/labelButton';
import {LOANS_SCREEN, LOAN_HISTORY_SCREEN, PAYMENT_SUMMARY_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import {useAppSelector} from '../../store';
import Spinner from '../../components/spinner/spinner';
import Title, {TEXT_TYPE_SUBTITLE} from '../../components/title/title';
import NewBox from '../../components/box/newBox';
import NavContainer from '../../components/navContainer/navContainer';

const applyImg = require('../../assets/images/Small-business-Lendigo.png');

const LoanActive: React.FC = () => {
    const navigation = useAppNavigation();
    const activeLoan = useAppSelector((state) => state.home.active_loan);

    let content = <Spinner />;

    if (activeLoan) {
        const {installments} = activeLoan;
        const outstandingAmount = activeLoan.amount_outstanding ? activeLoan.amount_outstanding.toString() : '0';
        const amountPaid = activeLoan.amount_paid ? activeLoan.amount_paid.toString() : '0';
        const amountOverdue = activeLoan.amount_overdue ? activeLoan.amount_overdue.toString() : '0';

        const dataServer = [];

        if (outstandingAmount)
            dataServer.push({
                amount: outstandingAmount,
                label: 'Outstanding amount',
            });
        if (amountPaid) dataServer.push({amount: amountPaid, label: 'Amount paid'});
        if (amountOverdue) dataServer.push({amount: amountOverdue, label: 'Amount overdue'});

        let firstNotPaidInstallment: Installment | undefined;
        let installmentRows = null;

        if (installments) {
            firstNotPaidInstallment = installments.find((installment: Installment) => installment.status !== 'PAID');
            installmentRows = <InstallmentRows installments={installments} />;
        }

        content = (
            <View>
                <CircularGraph data={dataServer} />
                <View style={[theme.styles.buttonWrapper]}>
                    {firstNotPaidInstallment !== undefined ? (
                        <PrimaryButton
                            disabled={false}
                            title={`PAY INSTALLMENT #${firstNotPaidInstallment.id} NOW`}
                            onPress={() =>
                                navigation.navigate(PAYMENT_SUMMARY_SCREEN, {
                                    installment: firstNotPaidInstallment,
                                })
                            }
                            eventName="tap_activeLoan_payNow"
                        />
                    ) : null}
                </View>
                <View style={styles.subtileMargin}>
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text="REPAYMENT PLAN"
                        otherColor={theme.colors.COLOR_GRAY_DARK}
                    />
                    {installmentRows}
                </View>
            </View>
        );
    } else {
        content = <NewBox btn={false} srcImg={applyImg} action={() => {}} title="No loan" textArea="" display />;
    }

    return (
        <NavContainer currentTab={LOANS_SCREEN}>
            <View style={theme.styles.radiusContainer}>
                {Platform.OS === 'web' ? (
                    <View>
                        <View>
                            <View style={[theme.styles.tabWrapper]}>
                                <View style={[theme.styles.verticalSpace, theme.styles.tabActiveContentStyle]}>
                                    <LabelButton
                                        disabled
                                        title="ACTIVE"
                                        onPress={() => {}}
                                        textColor={theme.colors.COLOR_PRIMARY}
                                        eventName="tap_loan_loanActive"
                                    />
                                </View>
                                <View style={[theme.styles.verticalSpace, theme.styles.tabInactiveContentStyle]}>
                                    <LabelButton
                                        disabled={false}
                                        title="HISTORY"
                                        onPress={() => navigation.navigate(LOAN_HISTORY_SCREEN)}
                                        textColor={theme.colors.COLOR_GRAY}
                                        eventName="tap_loan_loanHistory"
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                ) : null}
                {content}
            </View>
        </NavContainer>
    );
};

export default LoanActive;
