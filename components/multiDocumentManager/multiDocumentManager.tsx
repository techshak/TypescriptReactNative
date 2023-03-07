// import { faExclamationCircle } from '@fortawesome/free-solid-svg-icons';
import React, {useState} from 'react';
import * as DocumentPicker from 'expo-document-picker';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import theme from '../../styles/theme';
import {useAnalytics} from '../../utils/analytics/analytics';
import Icon from '../icon/icon';
import LabelButton from '../labelButton/labelButton';
import DocumentCard from './documentCard';
import styles from './multiDocumentManagerStyles';
import mime from 'react-native-mime-types';
import PasswordModal from './passwordModal';
import {addCacCertificate} from '../../features/profile/businessOrganization/businessOrganizationSlice';
import {isFulfilled} from '@reduxjs/toolkit';
import {store} from '../../store';
import {ErrorType} from '../../constants/typesConstants';
import {addStatement} from '../../features/profile/financialBankAccount.tsx/financialBankAccountSlice';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';

export interface StatementWithPassword {
    file: File;
    password: string;
}

interface MultiDocumentManagerProps {
    documents: StatementWithPassword[];
    setDocuments: (documents: StatementWithPassword[]) => void;
    screenName: string;
    requirements: string[];
    error: string | null;
    mimeType?: string;
    askPassword?: boolean;
}

export const submitCacFiles = async (
    documents: StatementWithPassword[],
    dispatch: typeof store.dispatch,
    setErrors: (errors: ErrorType | undefined) => void,
) => {
    const payload = new FormData();
    for (const file of documents) {
        payload.append('cac_documents', file.file);
    }
    const resultDocument = await dispatch(addCacCertificate(payload));
    if (!isFulfilled(resultDocument)) {
        setErrors(resultDocument.payload);
        return false;
    }
    return true;
};

export const submitStatements = async (
    documents: StatementWithPassword[],
    dispatch: typeof store.dispatch,
    setErrors: (errors: ErrorType | undefined) => void,
    bank_account_id: string,
) => {
    const payload = new FormData();
    documents.forEach((document) => {
        payload.append('bank_statement', document.file);
        payload.append('document_password', document.password);
    });

    const resultDocument = await dispatch(addStatement({formData: payload, bankAccountId: bank_account_id}));
    if (isFulfilled(resultDocument)) {
        return true;
    }
    setErrors(resultDocument.payload);
    return false;
};

const MultiDocumentManager: React.FC<MultiDocumentManagerProps> = ({
    documents,
    setDocuments,
    screenName,
    requirements,
    error,
    mimeType,
    askPassword,
}) => {
    const {logEvent} = useAnalytics();
    const [message, setMessage] = useState('');
    const [statementPassword, setStatementPassword] = useState('');
    const [dialogVisible, setDialogVisible] = useState(false);

    // Upload new document
    const selectDocument = async () => {
        logEvent(`tap_${screenName}_uploadDocument`);
        const result = await DocumentPicker.getDocumentAsync({type: ['image/*', 'application/pdf']});
        if (result.type === 'success') {
            if (!mimeType || mime.lookup(result.name) === mimeType) {
                if (result.file) {
                    addDocument({file: result.file, password: ''});
                }
                if (askPassword) {
                    setStatementPassword('');
                    setDialogVisible(true);
                }
            } else {
                setMessage('Invalid file format. Please insert a pdf');
            }
        }
    };

    const addDocument = (document: StatementWithPassword) => {
        setDocuments([...documents, document]);
    };

    const submitPassword = () => {
        const oldDocuments = [...documents];
        const oldDocumentsWithoutTheLastDocument = documents.filter((document, index) =>
            index < documents.length - 1 ? document : null,
        );
        const lastDocument = oldDocuments[documents.length - 1];
        const lastDocumentWithPassord = {...lastDocument, password: statementPassword};
        setDocuments(oldDocumentsWithoutTheLastDocument.concat([lastDocumentWithPassord]));
        setDialogVisible(false);
    };

    const removeDocument = (indexToDelete: number) => {
        setDocuments(documents.filter((document, index) => (index != indexToDelete ? document : null)));
    };

    return dialogVisible ? (
        <PasswordModal
            setStatementPassword={setStatementPassword}
            statementPassword={statementPassword}
            submitPassword={submitPassword}
        />
    ) : (
        <View>
            <View style={theme.styles.itemCentered}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text={message} otherColor={theme.colors.COLOR_PRIMARY} />
            </View>
            <View>
                {documents.map((document, index) => (
                    <DocumentCard
                        key={index}
                        document={document}
                        screenName={screenName}
                        index={index}
                        deleteDocument={() => removeDocument(index)}
                    />
                ))}
                {requirements && (
                    <View>
                        <Title
                            titleType={TEXT_TYPE_SUBTITLE}
                            text="REQUIRED"
                            otherColor={theme.colors.COLOR_CRITICAL}
                        />
                        {requirements.map((requirement, index) => (
                            <Title
                                key={index}
                                titleType={TEXT_TYPE_SUBTITLE}
                                text={requirement}
                                otherColor={theme.colors.COLOR_GRAY_DARK}
                            />
                        ))}
                    </View>
                )}
                <View style={styles.selectImage}>
                    <LabelButton
                        title="SELECT DOCUMENT"
                        onPress={selectDocument}
                        disabled={false}
                        textColor={theme.colors.COLOR_GREEN_DARK}
                        eventName="tap_select_document_button"
                    />
                </View>
            </View>
            {error && (
                <View>
                    <View style={styles.info}>
                        <Icon name={'faExclamationCircle'} color={theme.colors.COLOR_CRITICAL} />
                        <Text style={styles.errorLabel}>{error}</Text>
                    </View>
                </View>
            )}
        </View>
    );
};

export default MultiDocumentManager;
