import React from 'react';
import {View, ScrollView, Linking} from 'react-native';
// import {faPhone} from '@fortawesome/free-solid-svg-icons';
import {Avatar} from 'react-native-paper';
import theme from '../../styles/theme';
import Icon from '../icon/icon';
import styles from './ussdBankListStyles';
import bankChoices from '../../utils/banks';
import {BankUssdList} from '../../features/home/homeSlice';
import {IMAGE_SIZE, LOGO_SIZE} from './ussdBankListConstants';
import AppTouchable from '../pressables/touchableElement';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';

const logoLendigo = require('../../assets/images/logo.png');

interface UssdBanksProps {
    ussdBankAccountList: BankUssdList[];
}

const UssdBankList: React.FC<UssdBanksProps> = ({ussdBankAccountList}: UssdBanksProps) => {
    const callBank = (bankCall: BankUssdList) => {
        const dialedPhoneNumber = `tel:${bankCall.format}`;
        Linking.canOpenURL(dialedPhoneNumber).then((supported) => {
            if (supported) {
                Linking.openURL(dialedPhoneNumber);
            }
        });
    };

    const getBankLogo = (bankValue: string) => {
        const logo = bankChoices.find((bank) => bank.value === bankValue);
        if (logo === undefined) {
            return logoLendigo;
        }
        return logo!.image;
    };

    return (
        <ScrollView showsVerticalScrollIndicator style={styles.listSize}>
            {ussdBankAccountList.map((bank) => (
                <View style={[theme.styles.verticalSpace, theme.styles.flexOneRow]}>
                    <View style={[theme.styles.subInputMarginLeft, styles.smallFlex]}>
                        <Avatar.Image style={styles.bankLogo} source={getBankLogo(bank.value)} size={IMAGE_SIZE} />
                    </View>
                    <AppTouchable
                        onPress={() => callBank(bank)}
                        style={theme.styles.flexOneRow}
                        eventName="tap_loanPaymentMethod_callBank"
                    >
                        <View style={theme.styles.flexOneRow}>
                            <Title titleType={TEXT_TYPE_SUBTITLE} text={bank.name} subtitleExtraText={bank.format} />
                        </View>
                    </AppTouchable>
                    <AppTouchable
                        onPress={() => callBank(bank)}
                        style={styles.smallFlex}
                        eventName="tap_loanPaymentMethod_callBank"
                    >
                        <View style={[styles.smallFlex, styles.smallTopMargin]}>
                            <Icon name={'faPhone'} color={theme.colors.COLOR_PRIMARY} size={LOGO_SIZE} />
                        </View>
                    </AppTouchable>
                </View>
            ))}
        </ScrollView>
    );
};

export default UssdBankList;
