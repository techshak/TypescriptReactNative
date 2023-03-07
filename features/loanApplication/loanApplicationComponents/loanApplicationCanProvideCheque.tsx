import React, {Dispatch} from 'react';
import {yesNoChoices} from '../../../utils/choices';
import PickerInput from '../../../components/pickerInput/pickerInput';

interface LoanApplicationChequeProps {
    loanChequeData: string | number | boolean;
    setCheque: Dispatch<React.SetStateAction<string | number | boolean>>;
    error: string | null;
}
const LoanApplicationCanProvideCheque: React.FC<LoanApplicationChequeProps> = ({loanChequeData, setCheque, error}) => {
    return (
        <>
            {/* E25 */}
            <PickerInput
                label="Can you issue a cheque to secure your loan?"
                choices={yesNoChoices}
                setSelected={setCheque}
                selected={loanChequeData || ''}
                error={error}
                required={true}
                tip=""
            />
        </>
    );
};

export default LoanApplicationCanProvideCheque;
