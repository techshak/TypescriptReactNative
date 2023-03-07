import React from 'react';
import {View} from 'react-native';
// import {faInfoCircle} from '@fortawesome/free-solid-svg-icons';
import UssdBankList from '../../ussdBankList/ussdBankList';
import theme from '../../../styles/theme';
import {NAIRA_SYMBOL} from '../../../constants/constants';
import {BankUssdList} from '../../../features/home/homeSlice';
import styles from './ussdBankViewStyles';
import WarningCard from '../../warningCard/warningCard';
import {InstallmentType} from '../../../constants/typesConstants';
import Title, {TEXT_TYPE_SUBTITLE} from '../../title/title';

interface UssdBankViewProps {
    installment: InstallmentType;
    ussdBankAccountList: BankUssdList[];
}

const UssdBankView: React.FC<UssdBankViewProps> = ({installment, ussdBankAccountList}) => (
    <View>
        <WarningCard
            message="When we receive your bank transfer, your amount due will be updated."
            subMessage=""
            onPress={() => null}
            iconName={'faInfoCircle'}
            messageColor={theme.colors.COLOR_BLACK}
            eventName=""
        />
        <View>
            <Title titleType={TEXT_TYPE_SUBTITLE} otherColor={theme.colors.COLOR_GRAY_DARK} text="Select your bank" />
            <Title titleType={TEXT_TYPE_SUBTITLE} text="We will make the connection with your bank for the payment." />
        </View>
        <UssdBankList ussdBankAccountList={ussdBankAccountList} />
        <View style={[theme.styles.flexOneRow, theme.styles.contentMarginTop, styles.borderTop]}>
            <View style={[theme.styles.flexThree]}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text={`Installment #${installment.id} amount:`} />
            </View>
            <View style={[theme.styles.flexOne]}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text={`${NAIRA_SYMBOL}${installment.amount_remaining}`} bold />
            </View>
        </View>
    </View>
);

export default UssdBankView;
