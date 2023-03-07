import React from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import theme from '../../styles/theme';
import styles from './bankAccountCardStyles';
import Icon from '../icon/icon';
import bankChoices, {BankChoiceType} from '../../utils/banks';
import {
    BankAccount,
    submitFinancialDeleteBankAccount,
    submitFinancialMakePrimaryBankAccount,
} from '../../features/profile/financialBankAccount.tsx/financialBankAccountSlice';
import AppTouchable from '../pressables/touchableElement';
import {useAppDispatch} from '../../store';
import {GREEN_CHECK_CIRCLE} from '../icon/svgIcons';

export interface BankAccountCardType {
    bankAccount: BankAccount;
}

export const BankAccountCard: React.FC<BankAccountCardType> = ({bankAccount}) => {
    const dispatch = useAppDispatch();

    // Make bank primary bank api call
    const submitMakePrimary = async () => {
        await dispatch(submitFinancialMakePrimaryBankAccount({bankAccountId: bankAccount.bank_id}));
        // TODO IF FULLFILED MARK ACCOUNT AS PRIMARY ON STORE
    };

    // Delete bank api call
    const submitDelete = async () => {
        await dispatch(submitFinancialDeleteBankAccount({bankAccountId: bankAccount.bank_id}));
    };

    // Bank Name
    const getBankName = (bankCode: string) => {
        const found = bankChoices.find((element: BankChoiceType) => element.value === bankCode);
        if (found !== undefined) {
            return found!.label;
        }
        return 'Not available';
    };

    return (
        <View key={bankAccount.bank_id} style={theme.styles.flexOneRow}>
            {bankAccount.is_primary ? (
                <View style={styles.imageContainer}>
                    <Icon name={GREEN_CHECK_CIRCLE} color={theme.colors.COLOR_PRIMARY} size={25} />
                    <Text style={styles.primaryExtraText}>Primary Account</Text>
                </View>
            ) : (
                <View style={styles.imageContainer}>
                    {/* {edit && ( */}
                    <AppTouchable onPress={submitMakePrimary} eventName="tap_bankAccount_makePrimary">
                        <View style={theme.styles.itemCentered}>
                            <Icon name={GREEN_CHECK_CIRCLE} size={25} />
                            <Text style={styles.extraText}>Make Primary</Text>
                        </View>
                    </AppTouchable>
                    {/* )} */}
                </View>
            )}
            <View style={theme.styles.flexThreeColumn}>
                <View style={styles.messageContainer}>
                    <View style={styles.messageContainerSpacing}>
                        <Text style={styles.Text}>{`${getBankName(bankAccount.bank_name)}`}</Text>
                        <Text style={styles.accountNumberText}>{`${bankAccount.bank_account_number}`}</Text>
                    </View>
                </View>
            </View>
            {bankAccount.is_primary ? null : (
                <View style={styles.cardDeleteBackground}>
                    {/* {edit && ( */}
                    <AppTouchable onPress={submitDelete} eventName="tap_bankAccount_deleteAccount">
                        <View style={styles.deleteCardContainer}>
                            <Icon name={'faTrash'} color={theme.colors.COLOR_GRAY_DARK} size={20} />
                        </View>
                    </AppTouchable>
                    {/* )} */}
                </View>
            )}
            {/* {updateStatementCard && (
                <View style={styles.cardChangeBackground}>
                    <AppTouchable
                        onPress={() => navigation.navigate(BANK_SELECTION_SCREEN)}
                        eventName="tap_navigate_bankSelection"
                    >
                        <View style={styles.changeCardContainer}>
                            <Icon name={faExchangeAlt} color={theme.colors.COLOR_GRAY_DARK} size={20} />
                            <Text style={styles.primaryExtraText}>Change</Text>
                        </View>
                    </AppTouchable>
                </View>
            )} */}
        </View>
    );
};

export default BankAccountCard;
