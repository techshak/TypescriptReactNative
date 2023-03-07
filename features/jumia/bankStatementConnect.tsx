import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import {getError} from '../../utils/utils';
import ContactSupportButton from '../../components/contactSupportButton/contactSupportButton';
import {
    changeProvider,
    validateJumiaUserStatementsExist,
} from '../profile/financialBankAccount.tsx/financialBankAccountSlice';
import {
    APP_MESSAGES,
    BANK_STATEMENT_MANUAL,
    BANK_STATEMENT_PROVIDER_MONO,
    BANK_STATEMENT_PROVIDER_OKRA,
} from '../../constants/constants';
import Logo from '../../components/logo/logo';
import {JUMIA_CONNECT_BANK, LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import openExternalLink from '../../components/openExternalLink/openExternalLink';
import {useAppDispatch, useAppSelector} from '../../store';
import {ErrorType} from '../../constants/typesConstants';
import Title, {TEXT_TYPE_SUBTITLE} from '../../components/title/title';
import AppMessages from '../../components/appMessage/appMessages';
import ConnectBankAccountJumia from './connectBankAccountJumia';
import {addMessages, showMessage} from '../home/homeSlice';
// import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import {StatementWithPassword, submitStatements} from '../../components/multiDocumentManager/multiDocumentManager';
import useGetUpdates from '../../hooks/useGetUpdates';

const JumiaConnectBankAccount: React.FC = () => {
    useGetUpdates();
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();
    const bank_account_id = useAppSelector((state) => {
        if (state.home.financial_data && state.home.financial_data.bank_accounts) {
            const primary_bank_account = state.home.financial_data.bank_accounts.find((account) => account.is_primary);
            if (primary_bank_account) {
                return primary_bank_account.bank_id;
            }
        }
        return undefined;
    });

    const [errors, setErrors] = useState<ErrorType>();
    const [provider, setProvider] = useState<undefined | string>();
    const [documents, setDocuments] = useState<StatementWithPassword[]>([]);

    let supportButtonContent = (
        <ContactSupportButton
            onPress={() => getProvider(provider)}
            text="Unable to Connect Bank Statement?"
            hasIcon={false}
            eventName="tap_event_changeProvider"
        />
    );

    useEffect(() => {
        if (!provider) {
            getProvider(undefined);
        }
    }, []);

    const getProvider = async (currentProvider: string | undefined) => {
        const result = await dispatch(changeProvider({provider: currentProvider}));
        if (isFulfilled(result)) {
            setProvider(result.payload);
        }
    };

    if (provider === BANK_STATEMENT_PROVIDER_MONO) {
        supportButtonContent = (
            <ContactSupportButton
                onPress={() => getProvider(provider)}
                text="Unable to Connect Bank Account?"
                hasIcon={false}
                eventName="tap_event_changeProvider"
            />
        );
    } else if (provider === BANK_STATEMENT_PROVIDER_OKRA) {
        supportButtonContent = (
            <ContactSupportButton
                onPress={() => getProvider(provider)}
                text="Unable to Connect Bank Account?"
                hasIcon={false}
                eventName="tap_event_changeProvider"
            />
        );
    } else if (provider === BANK_STATEMENT_MANUAL) {
        supportButtonContent = <View />;
    } else {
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
    }

    const validateStatements = async () => {
        const result = await dispatch(validateJumiaUserStatementsExist());
        if (isFulfilled(result)) {
            dispatch(
                addMessages([
                    {
                        title: 'partnership with Jumia',
                        message: APP_MESSAGES.JUMIA_BANK_STATEMENTS_PARTNER,
                        iconType: 'faCheckCircle',
                        iconColor: theme.colors.COLOR_PRIMARY,
                        iconSize: 200,
                        buttonText: 'GO BACK',
                        buttonAction: () =>
                            openExternalLink({
                                navigation,
                                url: 'https://pay.jumia.com.ng/',
                                webViewData: {
                                    sourcePage: JUMIA_CONNECT_BANK,
                                    sourceScreen: 'jumia_connect',
                                    name: 'jumia_connect',
                                    title: 'Connect Bank Account',
                                },
                            }),
                        hasLogo: true,
                    },
                ]),
            );
            dispatch(showMessage());
        } else {
            setErrors(result.payload);
        }
    };

    // Validate primary bank account statements
    const submitValidateForm = async () => {
        if (bank_account_id) {
            const resultFiles = await submitStatements(documents, dispatch, setErrors, bank_account_id);
            if (resultFiles) {
                validateStatements();
            }
        } else {
            validateStatements();
        }
    };

    return (
        <AppMessages>
            <View style={theme.styles.container}>
                <View style={theme.styles.itemCentered}>
                    <Logo fixedSize />
                </View>
                <View style={theme.styles.itemCentered}>
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text={`${getError('non_field_errors', errors) ? getError('non_field_errors', errors) : ''}`}
                        otherColor={theme.colors.COLOR_CRITICAL}
                    />
                </View>
                <ConnectBankAccountJumia
                    provider={provider!}
                    getNextProvider={getProvider}
                    errors={errors}
                    setErrors={setErrors}
                    documents={documents}
                    setDocuments={setDocuments}
                />
                <View style={[theme.styles.flexRow, theme.styles.flexEnd]}>
                    <View style={theme.styles.verticalSpace}>{supportButtonContent}</View>
                </View>
                <View style={theme.styles.flexRow}>
                    <PrimaryButton
                        title="SUBMIT"
                        onPress={submitValidateForm}
                        disabled={false}
                        eventName="tap_event_validateStatements"
                    />
                </View>
            </View>
        </AppMessages>
    );
};

export default JumiaConnectBankAccount;
