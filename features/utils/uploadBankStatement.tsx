import React, {useState} from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import theme from '../../styles/theme';
import {deleteStatement} from '../profile/financialBankAccount.tsx/financialBankAccountSlice';
import Icon from '../../components/icon/icon';
import MultiDocumentManager, {
    StatementWithPassword,
    submitStatements,
} from '../../components/multiDocumentManager/multiDocumentManager';
import {HOME_SCREEN, UPLOAD_BANK_STATEMENTS_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import AppPressable from '../../components/pressables/pressableElement';
import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../store';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../components/title/title';
import {ErrorType} from '../../constants/typesConstants';
import DocumentCard from '../../components/multiDocumentManager/documentCard';
import {getError} from '../../utils/utils';
import PrimaryButton from '../../components/primaryButton/primaryButton';

const UploadBankStatement: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const bankAccounts = useAppSelector((state) =>
        state.home.financial_data ? state.home.financial_data.bank_accounts : [],
    );
    const [documents, setDocuments] = useState<StatementWithPassword[]>([]);
    const [errors, setErrors] = useState<undefined | ErrorType>();

    if (bankAccounts && bankAccounts.length > 0) {
        const primaryBankAccount = bankAccounts.find((bankAccount) => bankAccount.is_primary);
        if (primaryBankAccount) {
            const submitValidateForm = async () => {
                if (primaryBankAccount.bank_id) {
                    await submitStatements(documents, dispatch, setErrors, primaryBankAccount.bank_id);
                }
            };
            return (
                <NavContainer currentTab={HOME_SCREEN}>
                    <View style={theme.styles.flexRow}>
                        <AppPressable
                            style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                            onPress={() => navigation.navigate(HOME_SCREEN)}
                            eventName="tap_navigate_home"
                        >
                            <View style={theme.styles.profileLeftArrow}>
                                <Icon name={'faArrowLeft'} />
                            </View>
                        </AppPressable>
                        <View style={theme.styles.flexTen}>
                            <Title titleType={TEXT_TYPE_TITLE} text="Manual Bank Statements Upload" />
                        </View>
                    </View>
                    <View>
                        <View style={[theme.styles.verticalSpace, theme.styles.contentMarginTop]}>
                            <Title titleType={TEXT_TYPE_SUBTITLE} text="Bank statements" />
                        </View>
                        {primaryBankAccount.bank_statements.map((document: {id: string; url: string}) => (
                            <DocumentCard
                                key={document.id}
                                document={document}
                                screenName={UPLOAD_BANK_STATEMENTS_SCREEN}
                                index={document.id}
                                // TODO create funtion with this set errors...
                                deleteDocument={() => dispatch(deleteStatement({documentId: document.id}))}
                            />
                        ))}
                        <View>
                            <MultiDocumentManager
                                documents={documents}
                                setDocuments={setDocuments}
                                mimeType="application/pdf"
                                error={getError('bank_statement', errors)}
                                requirements={['1) 12 MONTHS OF BANK STATEMENT']}
                                screenName="manualStatement"
                                askPassword
                            />
                        </View>
                    </View>
                    <View style={theme.styles.flexRow}>
                        <PrimaryButton
                            title="SAVE"
                            onPress={submitValidateForm}
                            disabled={false}
                            eventName="tap_event_validateStatements"
                        />
                    </View>
                </NavContainer>
            );
        }
    }
    return (
        // TODO ADD ERROR MESSAGE IF NO PRIMARY BANK ACCOUNT OR BANK ACCOUNTS
        <View>Error</View>
    );
};

export default UploadBankStatement;
