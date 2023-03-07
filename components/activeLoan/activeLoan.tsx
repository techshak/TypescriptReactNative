import React from 'react';
import {Platform, View} from 'react-native';
import theme from '../../styles/theme';
import CircularGraph, {ElementCircularGraphProps} from '../circularGraph/circularGraph';
import PrimaryButton from '../primaryButton/primaryButton';
import {LOANS_SCREEN, LOAN_ACTIVE_SCREEN, PAYMENT_SUMMARY_SCREEN} from '../../constants/screenConstants';
import {ActiveLoanType} from '../../features/home/homeSlice';
import useAppNavigation from '../../hooks/useAppNavigation';
import {InstallmentType} from '../../constants/typesConstants';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';

interface ActiveLoanProps {
    activeLoan: ActiveLoanType | null;
}

const ActiveLoan: React.FC<ActiveLoanProps> = ({activeLoan}: ActiveLoanProps) => {
    const navigation = useAppNavigation();
    const navigateLoanDetails = () => {
        if (Platform.OS !== 'web') {
            navigation.navigate(LOANS_SCREEN);
        } else {
            navigation.navigate(LOAN_ACTIVE_SCREEN);
        }
    };

    let hasInstallmentNotPaid = false;

    if (activeLoan) {
        let firstNotPaidInstallment: InstallmentType;

        const {installments} = activeLoan;
        const outstandingAmount = activeLoan.amount_outstanding ? activeLoan.amount_outstanding.toString() : '0';
        const amountPaid = activeLoan.amount_paid ? activeLoan.amount_paid.toString() : '0';
        const amountOverdue = activeLoan.amount_overdue ? activeLoan.amount_overdue.toString() : '0';

        const dataServer: ElementCircularGraphProps[] = [];

        if (outstandingAmount)
            dataServer.push({
                amount: outstandingAmount,
                label: 'Outstanding amount',
            });
        if (amountPaid) dataServer.push({amount: amountPaid, label: 'Amount paid'});
        if (amountOverdue) dataServer.push({amount: amountOverdue, label: 'Amount overdue'});

        if (installments) {
            const installmentFound = installments.find((installment: InstallmentType) => installment.status !== 'PAID');
            if (installmentFound) {
                firstNotPaidInstallment = installmentFound;
                hasInstallmentNotPaid = true;
            }
        }

        return (
            <View>
                <View style={theme.styles.subInputMarginLeft}>
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text="ACTIVE LOAN"
                        otherColor={theme.colors.COLOR_GRAY_DARK}
                    />
                </View>
                <View style={theme.styles.mobileContainerMargin}>
                    <CircularGraph data={dataServer} />
                </View>
                <View style={[theme.styles.buttonWrapper]}>
                    <PrimaryButton
                        disabled={false}
                        color={theme.colors.COLOR_GRAY}
                        title="LOAN DETAILS"
                        onPress={() => navigateLoanDetails()}
                        eventName="tap_home_loanDetails"
                    />
                    {hasInstallmentNotPaid && (
                        <PrimaryButton
                            disabled={false}
                            title="PAY NOW"
                            onPress={() =>
                                navigation.navigate(PAYMENT_SUMMARY_SCREEN, {
                                    installment: firstNotPaidInstallment,
                                })
                            }
                            eventName="tap_activeLoan_payNow"
                        />
                    )}
                </View>
            </View>
        );
    }
    return <View />;
};

export default ActiveLoan;
