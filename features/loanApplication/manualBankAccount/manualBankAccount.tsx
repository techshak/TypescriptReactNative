import React, {useState} from 'react';
import {View} from 'react-native';

import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import {getError} from '../../../utils/utils';
import {DEFAULT_ERROR_MESSAGE} from '../../../constants/constants';
import {
    FinancialBankAccountPayload,
    submitFinancialAddBankAccount,
} from '../../profile/financialBankAccount.tsx/financialBankAccountSlice';
import {ErrorType} from '../../../constants/typesConstants';
import {useAppDispatch} from '../../../store';
import MultiDocumentManager, {
    StatementWithPassword,
    submitStatements,
} from '../../../components/multiDocumentManager/multiDocumentManager';
import PickerInput from '../../../components/pickerInput/pickerInput';
import bankChoices from '../../../utils/banks';
// import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import {addMessages, showMessage} from '../../home/homeSlice';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../../components/title/title';
import Input, {INPUT_TYPE_NUMBER} from '../../../components/input/input';

interface ManualBankStatementsProps {
    errors: ErrorType | undefined;
    setErrors: (payload: ErrorType | undefined) => void;
}

const ManualBankStatements: React.FC<ManualBankStatementsProps> = ({errors, setErrors}) => {
    const dispatch = useAppDispatch();
    // User info
    const [bankName, setBankName] = useState<string | number | boolean>('0');
    const [bankAccountNumber, setBankAccountNumber] = useState('');
    const [documents, setDocuments] = useState<StatementWithPassword[]>([]);

    // VALIDATE FINANCIAL BANK ACCOUNT FORM DATA - SAVE
    const submitForm = async () => {
        const payload: FinancialBankAccountPayload = {
            bank_name: bankName,
            bank_account_number: bankAccountNumber,
        };
        let result;
        // Add bank account
        result = await dispatch(submitFinancialAddBankAccount(payload));

        if (isFulfilled(result)) {
            const resultStatements = await submitStatements(
                documents,
                dispatch,
                setErrors,
                result.payload.details_bank_id,
            );
            if (isFulfilled(resultStatements)) {
                dispatch(
                    addMessages([
                        {
                            title: 'Your account has been added with success',
                            message: '',
                            iconType: 'faCheckCircle',
                            iconColor: theme.colors.COLOR_PRIMARY,
                            iconSize: 55,
                            buttonText: 'Continue',
                            hasLogo: false,
                            actionButton: () => {
                                // get next message in missing loan application data
                                dispatch(showMessage());
                            },
                        },
                    ]),
                );
                dispatch(showMessage());
            }
        } else {
            setErrors(result.payload);
        }
    };

    return (
        <View>
            {errors && (
                <View style={theme.styles.itemCentered}>
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text={`${DEFAULT_ERROR_MESSAGE} ${
                            getError('non_field_errors', errors) ? getError('non_field_errors', errors) : ''
                        }`}
                        otherColor={theme.colors.COLOR_CRITICAL}
                    />
                </View>
            )}
            <View>
                <View style={theme.styles.contentMarginTop}>
                    <Title titleType={TEXT_TYPE_TITLE} text="Connect bank account" />
                </View>
                {/* Bank */}
                <PickerInput
                    label=""
                    choices={bankChoices}
                    selected={bankName}
                    setSelected={setBankName}
                    error={getError('bank_name', errors)}
                />
                {/* account number */}
                <Input
                    type={INPUT_TYPE_NUMBER}
                    label="Account number"
                    placeholder="Account number"
                    setValue={setBankAccountNumber}
                    error={getError('bank_account_number', errors)}
                    required={false}
                    tip=""
                    value={bankAccountNumber}
                />
                {/* STATEMENTS */}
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
                <PrimaryButton title="Submit" onPress={submitForm} eventName="tap_bank_add_save" />
            </View>
        </View>
    );
};

export default ManualBankStatements;
