import React, {Dispatch} from 'react';
import {View} from 'react-native';
import PickerInput from '../../../components/pickerInput/pickerInput';
import {lengthChoices} from '../../../utils/choices';

interface LoanApplicationTenorProps {
    loanLengthData: number | string | boolean;
    setTenor: Dispatch<React.SetStateAction<string | number | boolean>>;
    error: string | null;
}

const LoanApplicationTenor: React.FC<LoanApplicationTenorProps> = ({loanLengthData, setTenor, error}) => (
    <>
        {/* Length Choices */}
        <PickerInput
            label="How long do you need it for?"
            choices={lengthChoices}
            setSelected={setTenor}
            selected={loanLengthData || ''}
            error={error}
            required={false}
            tip=""
        />
        <View></View>
    </>
);

export default LoanApplicationTenor;
