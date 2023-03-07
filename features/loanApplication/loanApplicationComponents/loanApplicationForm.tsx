import React, {Dispatch, SetStateAction} from 'react';
import LoanApplicationRepaymentPeriodicity from './loanApplicationRepaymentPeriodicity';
import LoanApplicationAmount from './loanApplicationAmount';
import LoanApplicationTenor from './loanApplicationTenor';
import LoanApplicationCanProvideCheque from './loanApplicationCanProvideCheque';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import {View} from 'react-native';
import {ErrorType} from '../../../constants/typesConstants';
import {getError} from '../../../utils/utils';
import LoanApplicationReason from './loanApplicationReason';

interface LoanApplicationFormProps {
    loanLength: string | number | boolean;
    setLoanLength: Dispatch<SetStateAction<string | number | boolean>>;
    reason: string | number | boolean;
    setLoanReason: Dispatch<SetStateAction<string | number | boolean>>;
    amount: number;
    setLoanAmount: Dispatch<SetStateAction<number>>;
    repaymentPeriodicity: number | string | boolean;
    setPeriodicity: Dispatch<SetStateAction<number | string | boolean>>;
    provideCheque: number | string | boolean;
    setProvideCheque: Dispatch<SetStateAction<number | string | boolean>>;
    submitForm: () => void;
    eventName: string;
    errors: ErrorType | undefined;
}

const LoanApplicationForm: React.FC<LoanApplicationFormProps> = ({
    submitForm,
    reason,
    setLoanReason,
    amount,
    setLoanAmount,
    repaymentPeriodicity,
    setPeriodicity,
    provideCheque,
    setProvideCheque,
    loanLength,
    setLoanLength,
    eventName,
    errors,
}) => (
    <>
        <LoanApplicationAmount
            loanAmountData={amount}
            setAmount={setLoanAmount}
            error={getError('request_amount', errors)}
        />

        <LoanApplicationReason
            loanReasonData={reason}
            setReason={setLoanReason}
            error={getError('use_of_proceeds', errors)}
        />

        <LoanApplicationTenor
            loanLengthData={loanLength}
            setTenor={setLoanLength}
            error={getError('request_tenor_days', errors)}
        />

        <LoanApplicationRepaymentPeriodicity
            loanPeriodicityData={repaymentPeriodicity}
            setPeriod={setPeriodicity}
            error={getError('request_repayment_periodicity', errors)}
        />
        <LoanApplicationCanProvideCheque
            loanChequeData={provideCheque}
            setCheque={setProvideCheque}
            error={getError('can_provide_cheque', errors)}
        />

        <View>
            <PrimaryButton
                disabled={loanLength === -1 || reason === -1 || repaymentPeriodicity === -1 || provideCheque === ''}
                title="Continue"
                onPress={submitForm}
                eventName={eventName}
            />
        </View>
    </>
);

export default LoanApplicationForm;
