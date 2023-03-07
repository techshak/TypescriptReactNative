import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import styles from './installmentRowsStyles';
import theme from '../../styles/theme';
import {NAIRA_SYMBOL, FONT_FAMILY} from '../../constants/constants';
import {formatNumber} from '../../utils/utils';

export interface Installment {
    id: number;
    amount: number;
    penalty: number;
    amountRemaining: number;
    status: string;
    dateDue: string;
}

type InstallmentType = {
    id: number;
    amount: number;
    penalty: number;
    amount_remaining: number;
    status: string;
    date_due: string;
};

export const InstallmentItem: React.FC<Installment> = ({id, amount, penalty, amountRemaining, status, dateDue}) => {
    let amountPenaltyView = null;
    let amountLeftView = null;
    if (penalty > 0) {
        amountPenaltyView = <Text style={styles.textLeft}>{NAIRA_SYMBOL + formatNumber(amount + penalty)}</Text>;
    }
    if (amountRemaining > 0 && amountRemaining < amount) {
        amountLeftView = <Text style={styles.textLeft}>{NAIRA_SYMBOL + formatNumber(amountRemaining)}</Text>;
    }

    let textColor;
    /* eslint indent: [2, 4, {"SwitchCase": 1}] */
    switch (status) {
        case 'PAID':
            textColor = theme.colors.COLOR_PRIMARY;
            break;
        case 'OVERDUE':
            textColor = theme.colors.COLOR_CRITICAL;
            break;
        case 'PAID PARTIALLY':
            textColor = theme.colors.COLOR_GRAY;
            break;
        default:
            textColor = theme.colors.COLOR_GRAY;
    }

    return (
        <View
            key={id}
            style={[
                styles.container,
                {
                    backgroundColor:
                        status === 'OVERDUE' ? theme.colors.COLOR_RED_VERY_LIGHT : theme.colors.COLOR_OFF_WHITE,
                },
            ]}
        >
            <View style={theme.styles.flexOne}>
                <Text style={styles.textLeft}>{dateDue}</Text>
                <Text style={styles.grayTextLeft}>{`Installment #${id}`}</Text>
                {penalty > 0 || status === 'OVERDUE' ? (
                    <Text style={styles.criticalTextLeft}>{`+${NAIRA_SYMBOL} ${formatNumber(penalty)} late fee`}</Text>
                ) : null}
                {amount - amountRemaining > 0 ? (
                    <Text style={styles.greenTextLeft}>
                        {`-${NAIRA_SYMBOL} ${formatNumber(amount - amountRemaining)} paid`}
                    </Text>
                ) : null}
            </View>
            <View style={theme.styles.flexOne}>
                <Text
                    style={[
                        styles.textLeft,
                        styles.smallVerticalSpace,
                        {
                            color: textColor,
                        },
                    ]}
                >
                    {status}
                </Text>
                <Text
                    style={{
                        fontFamily: FONT_FAMILY,
                        fontSize: 14,
                        textDecorationLine: status ? 'line-through' : 'none',
                        backgroundColor:
                            status === 'OVERDUE' ? theme.colors.COLOR_RED_VERY_LIGHT : theme.colors.COLOR_OFF_WHITE,
                    }}
                >
                    {NAIRA_SYMBOL + formatNumber(amount)}
                </Text>
                <Text />
                {amountPenaltyView}
                {amountLeftView}
            </View>
        </View>
    );
};

interface InstallmentRowsType {
    installments: InstallmentType[];
}

const InstallmentRows: React.FC<InstallmentRowsType> = ({installments}) => {
    const renderInstallment = (installment: InstallmentType) => (
        <InstallmentItem
            id={installment.id}
            amount={installment.amount}
            penalty={installment.penalty}
            amountRemaining={installment.amount_remaining}
            status={installment.status}
            dateDue={installment.date_due}
        />
    );
    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            {installments.map((installment) => renderInstallment(installment))}
        </ScrollView>
    );
};

export default InstallmentRows;
