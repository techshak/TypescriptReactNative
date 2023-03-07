import React, {useState} from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import theme from '../../styles/theme';
import {HOME_SCREEN, LOANS_SCREEN} from '../../constants/screenConstants';
import Icon from '../../components/icon/icon';
import PickerInput from '../../components/pickerInput/pickerInput';
import UssdBankView from '../../components/loanPaymentMethods/ussdBank/ussdBankView';
import BankTransferView from '../../components/loanPaymentMethods/bankTransfer/bankTransferView';
import useAppNavigation from '../../hooks/useAppNavigation';
import AppPressable from '../../components/pressables/pressableElement';
import {InstallmentType} from '../../constants/typesConstants';
import {useAppSelector} from '../../store';
import Title, {TEXT_TYPE_TITLE} from '../../components/title/title';
import NavContainer from '../../components/navContainer/navContainer';

interface PaymentSummaryPropTypes {
    route: {
        params: {
            installment: InstallmentType;
        };
    };
}

const PaymentSummary: React.FC<PaymentSummaryPropTypes> = ({route}) => {
    // TODO CHANGE THIS TO REDUX
    const {installment} = route.params;
    const navigation = useAppNavigation();

    const {bank, bankAccountNumber, ussdBanks} = useAppSelector((state) => {
        return {
            bank: state.auth.banking.collection_account.bank_name,
            bankAccountNumber: state.auth.banking.collection_account.bank_account_number,
            ussdBanks: state.home.active_loan!.list_ussd_for_next_installment,
        };
    });

    const [paymentMethod, setPaymentMethod] = useState<string | number | boolean>(
        ussdBanks.length > 0 ? 'USSD' : 'BANK_TRANSFER',
    );

    let paymentMethodChoices = [];
    // change choices for payment options depending on user eligibility
    if (ussdBanks.length === 0) {
        paymentMethodChoices = [{value: 'BANK_TRANSFER', label: 'Bank Transfer'}];
    } else {
        paymentMethodChoices = [
            {value: 'USSD', label: 'USSD'},
            {value: 'BANK_TRANSFER', label: 'Bank Transfer'},
        ];
    }

    return (
        <NavContainer currentTab={LOANS_SCREEN}>
            <View style={theme.styles.flexRow}>
                <AppPressable
                    style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                    onPress={navigation.goBack}
                    eventName="tap_paymentMethods_goBack"
                >
                    <View style={theme.styles.profileLeftArrow}>
                        <Icon name={'faArrowLeft'} />
                    </View>
                </AppPressable>
                <View style={theme.styles.flexSix}>
                    <Title
                        titleType={TEXT_TYPE_TITLE}
                        text="Payment summary"
                        otherColor={theme.colors.COLOR_GRAY_DARK}
                    />
                </View>
            </View>
            <View style={theme.styles.flexTen}>
                <Title titleType={TEXT_TYPE_TITLE} text="Select a payment method" />
            </View>
            {paymentMethodChoices.length > 1 && (
                <PickerInput
                    label=""
                    choices={paymentMethodChoices}
                    selected={paymentMethod}
                    setSelected={setPaymentMethod}
                    error={null}
                />
            )}
            {paymentMethod === 'USSD' && (
                <UssdBankView installment={installment} ussdBankAccountList={ussdBanks || []} />
            )}
            {paymentMethod === 'BANK_TRANSFER' && (
                <BankTransferView
                    installment={installment}
                    bankName={bank}
                    bankAccountNumber={bankAccountNumber}
                    onPress={() => navigation.navigate(HOME_SCREEN)}
                    eventName="tap_paymentMethods_home"
                />
            )}
        </NavContainer>
    );
};

export default PaymentSummary;
