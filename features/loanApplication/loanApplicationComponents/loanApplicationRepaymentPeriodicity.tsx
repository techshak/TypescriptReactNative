import React, {Dispatch} from 'react';
import PickerInput from '../../../components/pickerInput/pickerInput';
import {periodicityChoices} from '../../../utils/choices';

interface LoanApplicationPeriodicityProps {
    loanPeriodicityData: number | string | boolean;
    setPeriod: Dispatch<React.SetStateAction<string | number | boolean>>;
    error: string | null;
}
const LoanApplicationRepaymentPeriodicity: React.FC<LoanApplicationPeriodicityProps> = ({
    loanPeriodicityData,
    setPeriod,
    error,
}) => (
    <>
        {/* periodicity Choices */}
        <PickerInput
            label="How often would you like to repay?"
            choices={periodicityChoices}
            setSelected={setPeriod}
            selected={loanPeriodicityData || ''}
            error={error}
            required={false}
            tip=""
        />
    </>
);

export default LoanApplicationRepaymentPeriodicity;
