import React, {Dispatch} from 'react';
import PickerInput from '../../../components/pickerInput/pickerInput';
import {loanReasonChoices} from '../../../utils/choices';

interface LoanApplicationReasonProps {
    loanReasonData: number | string | boolean;
    setReason: Dispatch<React.SetStateAction<string | number | boolean>>;
    error: string | null;
}

const LoanApplicationReason: React.FC<LoanApplicationReasonProps> = ({loanReasonData, setReason, error}) => (
    <>
        {/* Loan Reason */}
        <PickerInput
            choices={loanReasonChoices}
            label="Why do you need the loan?"
            setSelected={setReason}
            selected={loanReasonData || ''}
            error={error}
        />
    </>
);

export default LoanApplicationReason;
