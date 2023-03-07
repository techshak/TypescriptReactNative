import React, {Dispatch} from 'react';
import {View} from 'react-native';
import theme from '../../../styles/theme';
import Slider from '../../../components/slider/slider';
import {MAXIMUM_LOAN_VALUE, MINIMUM_LOAN_VALUE, NAIRA_SYMBOL, LOAN_AMOUNT_STEP} from '../../../constants/constants';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';

interface LoanApplicationAmountProps {
    loanAmountData: number;
    setAmount: Dispatch<React.SetStateAction<number>>;
    error: string | null;
}

const LoanApplicationAmount: React.FC<LoanApplicationAmountProps> = ({loanAmountData, setAmount, error}) => {
    return (
        <>
            <View style={[theme.styles.verticalSpace, theme.styles.contentMarginTop, theme.styles.titleMarginLeft]}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text="How much do you need?" />
            </View>
            {/* Loan Amount */}
            <Slider
                minimumValue={MINIMUM_LOAN_VALUE}
                maximumValue={MAXIMUM_LOAN_VALUE}
                initialValue={loanAmountData}
                setValue={setAmount}
                symbol={NAIRA_SYMBOL}
                step={LOAN_AMOUNT_STEP}
                error={error}
            />
        </>
    );
};

export default LoanApplicationAmount;
