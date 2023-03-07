import React from 'react';
import {View} from 'react-native';
// import {faInfoCircle} from '@fortawesome/free-solid-svg-icons';
import theme from '../../../styles/theme';
import loanStyles from '../../../features/loan/loanStyles';
import WarningCard from '../../warningCard/warningCard';
import {InstallmentItem} from '../../installmentRows/installmentRows';
import SummaryRow from '../../summaryRow/summaryRow';
import {InstallmentType} from '../../../constants/typesConstants';
import Title, {TEXT_TYPE_SUBTITLE} from '../../title/title';

interface BankTransferProps {
    installment: InstallmentType;
    bankName: string;
    bankAccountNumber: string;
    onPress: () => void;
    eventName: string;
}

const BankTransferView: React.FC<BankTransferProps> = ({
    installment,
    bankName,
    bankAccountNumber,
    onPress,
    eventName,
}) => (
    <View>
        <WarningCard
            message="When we receive your bank transfer, your amount due will be updated."
            subMessage=""
            onPress={onPress}
            iconName={'faInfoCircle'}
            messageColor={theme.colors.COLOR_BLACK}
            eventName={eventName}
        />
        <View style={loanStyles.topMargin}>
            <View style={loanStyles.subtileMargin}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text="Loan payment" otherColor={theme.colors.COLOR_GRAY_DARK} />
            </View>
            <InstallmentItem
                id={installment.id}
                amount={installment.amount}
                penalty={installment.penalty}
                amountRemaining={installment.amount_remaining}
                status={installment.status}
                dateDue={installment.date_due}
            />
            {installment.status !== 'PAID' && (
                <View style={loanStyles.topMargin}>
                    <View style={loanStyles.activeLoansContainer}>
                        <Title
                            titleType={TEXT_TYPE_SUBTITLE}
                            text="Payment by bank transfer"
                            otherColor={theme.colors.COLOR_GRAY_DARK}
                        />
                    </View>
                    <View>
                        <SummaryRow label="BANK" value={bankName} />
                        <SummaryRow label="ACCOUNT NUMBER" value={bankAccountNumber} />
                    </View>
                </View>
            )}
        </View>
    </View>
);

export default BankTransferView;
