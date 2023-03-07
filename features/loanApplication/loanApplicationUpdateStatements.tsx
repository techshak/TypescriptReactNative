import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import theme from '../../styles/theme';
import {BANK_STATEMENT_MANUAL, BANK_STATEMENT_PROVIDER_SUPPORT} from '../../constants/constants';
import {HOME_SCREEN, LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import {useAppDispatch} from '../../store';
import {changeProvider} from '../profile/financialBankAccount.tsx/financialBankAccountSlice';
import ContactSupportButton from '../../components/contactSupportButton/contactSupportButton';
import {isFulfilled} from '@reduxjs/toolkit';
import ConnectBankAccount from '../../components/connectBankAccountComponent/connectBankAccountComponent';
import openExternalLink from '../../components/openExternalLink/openExternalLink';
import {ErrorType} from '../../constants/typesConstants';
import NavContainer from '../../components/navContainer/navContainer';

const LoanApplicationUpdateStatements: React.FC = () => {
    const dispatch = useAppDispatch();
    const [provider, setProvider] = useState<undefined | string>();
    const [errors, setErrors] = useState<ErrorType | undefined>();
    const navigation = useAppNavigation();

    useEffect(() => {
        if (!provider) {
            getProvider(undefined);
        }
    }, []);

    let supportButtonContent = <View />;

    const getProvider = async (currentProvider: string | undefined) => {
        const result = await dispatch(changeProvider({provider: currentProvider}));
        if (isFulfilled(result)) {
            setProvider(result.payload);
        }
    };

    if (provider === BANK_STATEMENT_PROVIDER_SUPPORT) {
        supportButtonContent = (
            <ContactSupportButton
                onPress={() =>
                    openExternalLink({
                        url: 'https://lendigo.ng/contact-lendigo/',
                        webViewData: {
                            sourcePage: LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN,
                            sourceScreen: 'providers',
                            name: 'contactSupport',
                            title: 'Contact Support',
                        },
                        navigation,
                    })
                }
                text="Contact Support"
                hasIcon
                eventName="tap_event_contactSupport"
            />
        );
    } else if (provider === BANK_STATEMENT_MANUAL) {
        supportButtonContent = <View />;
    } else {
        supportButtonContent = (
            <ContactSupportButton
                onPress={() => getProvider(provider)}
                text="Unable to Connect Bank Statement?"
                hasIcon={false}
                eventName="tap_event_changeProvider"
            />
        );
    }

    return (
        <NavContainer currentTab={HOME_SCREEN}>
            <View>
                <View style={[theme.styles.verticalSpace]} />
                <ConnectBankAccount
                    provider={provider!}
                    getNextProvider={getProvider}
                    errors={errors}
                    setErrors={setErrors}
                />
                <View style={[theme.styles.verticalSpace]}>
                    <Text style={theme.styles.smallNoteText}>
                        * This is a safe process and we only require this information to check and confirm your
                        eligibility
                    </Text>
                </View>
            </View>
            <View style={[theme.styles.flexRow, theme.styles.flexEnd]}>
                <View style={theme.styles.verticalSpace}>{supportButtonContent}</View>
            </View>
        </NavContainer>
    );
};

export default LoanApplicationUpdateStatements;
