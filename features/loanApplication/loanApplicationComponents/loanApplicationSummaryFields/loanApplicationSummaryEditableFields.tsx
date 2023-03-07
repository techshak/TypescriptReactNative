import React, {useState} from 'react';
import {isFulfilled} from '@reduxjs/toolkit';
import {
    editLoanApplicationSummary,
    LoanApplicationType,
    SendLoanApplicationPayload,
    SummaryLoanTermsRowsTypes,
} from '../../loanApplicationSlice';
import {HOME_SCREEN} from '../../../../constants/screenConstants';
import SummaryLoanTerms from '../../../../components/summaryLoanTerms/summaryLoanTerms';
import {ErrorType} from '../../../../constants/typesConstants';
import useAppNavigation from '../../../../hooks/useAppNavigation';
import {useAppDispatch} from '../../../../store';
import LoanApplicationForm from '../loanApplicationForm';
import { View } from 'react-native';

interface LoanApplicationSummaryEditableFieldsProps {
    loanApplication: LoanApplicationType;
    loanApplicationId?: string;
    errors?: ErrorType;
    loanTerms: SummaryLoanTermsRowsTypes[];
}

const defaultProps = {
    loanTerms: undefined,
};

const LoanApplicationSummaryEditableFields: React.FC<LoanApplicationSummaryEditableFieldsProps> = ({
    loanApplication,
    loanApplicationId,
    loanTerms,
}: LoanApplicationSummaryEditableFieldsProps) => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const [summaryLoanAmount, setLoanAmount] = useState(loanApplication.request_amount);
    const [summaryLoanReason, setLoanReason] = useState<string | number | boolean>(loanApplication.use_of_proceeds);
    const [summaryTenor, setTenor] = useState<string | number | boolean>(loanApplication.request_tenor_days);
    const [summaryPeriodicity, setPeriodicity] = useState<string | number | boolean>(
        loanApplication.request_repayment_periodicity,
    );
    const [summaryCanProvideCheque, setCanProvideCheque] = useState<string | number | boolean>(
        loanApplication.can_provide_cheque,
    );

    const [errors, setErrors] = useState<ErrorType>();

    const submitLoanApplicationSummary = async () => {
        const payload: SendLoanApplicationPayload = {
            use_of_proceeds: summaryLoanReason,
            request_amount: summaryLoanAmount,
            request_tenor_days: summaryTenor,
            request_repayment_periodicity: summaryPeriodicity,
            can_provide_cheque: !!summaryCanProvideCheque,
            loanApplicationId,
        };
        const result = await dispatch(editLoanApplicationSummary(payload));
        if (isFulfilled(result)) {
            navigation.navigate(HOME_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    return (
        <View>
            <LoanApplicationForm
                submitForm={submitLoanApplicationSummary}
                loanLength={summaryTenor}
                setLoanLength={setTenor}
                reason={summaryLoanReason}
                setLoanReason={setLoanReason}
                amount={summaryLoanAmount}
                setLoanAmount={setLoanAmount}
                repaymentPeriodicity={summaryPeriodicity}
                setPeriodicity={setPeriodicity}
                provideCheque={summaryCanProvideCheque}
                setProvideCheque={setCanProvideCheque}
                eventName="tap_loanApplicationTerms_edit"
                errors={errors}
            />
            <SummaryLoanTerms loanTerms={loanTerms} />
        </View>
    );
};

LoanApplicationSummaryEditableFields.defaultProps = defaultProps;

export default LoanApplicationSummaryEditableFields;
