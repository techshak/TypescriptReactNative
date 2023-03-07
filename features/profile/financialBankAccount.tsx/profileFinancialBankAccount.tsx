import React from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import theme from '../../../styles/theme';
import {BankAccountCard} from '../../../components/bankAccountCard/bankAccountCard';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import Icon from '../../../components/icon/icon';
import LabelButton from '../../../components/labelButton/labelButton';
import {ADD_BANK_ACCOUNT_SCREEN, PROFILE_MENU_SCREEN, PROFILE_SCREEN} from '../../../constants/screenConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import {useAppSelector} from '../../../store';
import {BankAccount} from './financialBankAccountSlice';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../../components/title/title';

const FinancialBankAccountInformation: React.FC = () => {
    const navigation = useAppNavigation();

    const {bankAccounts, messages} = useAppSelector((state) => ({
        bankAccounts: state.home.financial_data ? state.home.financial_data.bank_accounts : [],
        messages: state.home.appMessages,
    }));

    return (
        <NavContainer currentTab={PROFILE_SCREEN}>
            <View style={theme.styles.flexRow}>
                <AppPressable
                    style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                    onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                    eventName="tap_bankAccount_profile"
                >
                    <View style={theme.styles.profileLeftArrow}>
                        <Icon name={'faArrowLeft'} />
                    </View>
                </AppPressable>
                <View style={theme.styles.flexTen}>
                    <Title titleType={TEXT_TYPE_TITLE} text="Bank account information" />
                </View>
            </View>

            <View style={theme.styles.radiusContainer}>
                {bankAccounts &&
                    bankAccounts.map((bankAccount: BankAccount) => <BankAccountCard bankAccount={bankAccount} />)}
                <View style={[theme.styles.subInputMarginLeft, theme.styles.contentMarginTop]}>
                    <View style={[theme.styles.itemCentered]}>
                        <Title
                            titleType={TEXT_TYPE_SUBTITLE}
                            text="Add multiple bank accounts to get a higher loan offer"
                        />
                    </View>
                    {/* {editable && ( */}
                    <View style={[theme.styles.itemCentered, theme.styles.contentMarginTop]}>
                        <LabelButton
                            title="ADD ACCOUNT"
                            textColor={theme.colors.COLOR_PRIMARY}
                            onPress={() => navigation.navigate(ADD_BANK_ACCOUNT_SCREEN)}
                            disabled={false}
                            eventName="tap_addAccount"
                        />
                    </View>
                    {/* )} */}
                </View>
                {!!messages && bankAccounts && bankAccounts.length > 0 && (
                    <PrimaryButton title="Save" onPress={() => {}} disabled={false} eventName="tap_bankAccount_save" />
                )}
            </View>
        </NavContainer>
    );
};

export default FinancialBankAccountInformation;
