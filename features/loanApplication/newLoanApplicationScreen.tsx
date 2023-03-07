import React, {useState} from 'react';
import useAppNavigation from '../../hooks/useAppNavigation';
import {LOAN_APPLICATION_SUMMARY_SCREEN} from '../../constants/screenConstants';
import NavContainer from '../../components/navContainer/navContainer';
import {setLoanApplicationTerms} from './loanApplicationSlice';
import {MINIMUM_LOAN_VALUE} from '../../constants/constants';
import {useAppDispatch} from '../../store';
import LoanApplicationForm from './loanApplicationComponents/loanApplicationForm';
import { ScrollView, View } from 'react-native';
import Icon from '../../components/icon/icon';
import Title, { TEXT_TYPE_SUBTITLE } from '../../components/title/title';
import { LEFT_VECTOR_ICON } from '../../components/icon/svgIcons';
import theme from '../../styles/theme';
import AppPressable from '../../components/pressables/pressableElement';

const NewLoanApplicationScreen: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const [loanLength, setLoanLength] = useState<string | number | boolean>('');
    const [reason, setLoanReason] = useState<string | number | boolean>('');
    const [amount, setLoanAmount] = useState<number>(MINIMUM_LOAN_VALUE);
    const [repaymentPeriodicity, setPeriodicity] = useState<string | number | boolean>('');
    const [provideCheque, setProvideCheque] = useState<string | number | boolean>('');

    const submitForm = async () => {
        const payload = {
            use_of_proceeds: reason,
            request_amount: amount,
            request_tenor_days: loanLength,
            request_repayment_periodicity: repaymentPeriodicity,
            can_provide_cheque: provideCheque,
        };
        dispatch(setLoanApplicationTerms(payload));
        navigation.navigate(LOAN_APPLICATION_SUMMARY_SCREEN);
    };

    return (
        <NavContainer>
            <ScrollView style={{paddingBottom: '10%'}}>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.goBack}
                        eventName="tap_navigate_home"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Loan Request" />
                    </View>
                </View>
                <LoanApplicationForm
                    submitForm={submitForm}
                    loanLength={loanLength}
                    setLoanLength={setLoanLength}
                    reason={reason}
                    setLoanReason={setLoanReason}
                    amount={amount}
                    setLoanAmount={setLoanAmount}
                    repaymentPeriodicity={repaymentPeriodicity}
                    setPeriodicity={setPeriodicity}
                    provideCheque={provideCheque}
                    setProvideCheque={setProvideCheque}
                    eventName="tap_loanApplication_continue"
                    errors={undefined}
                />
            </ScrollView>
        </NavContainer>
    );
};

export default NewLoanApplicationScreen;
