import React, {useState} from 'react';
import {View, Platform, Linking} from 'react-native';

import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import {getError} from '../../utils/utils';
import {DEFAULT_ERROR_MESSAGE} from '../../constants/constants';
import Logo from '../../components/logo/logo';
import PickerInput from '../../components/pickerInput/pickerInput';
import bankChoices from '../../utils/banks';
import {
    JumiaFinancialInformationPayload,
    submitJumiaFinancialInformation,
} from '../profile/financialBankAccount.tsx/financialBankAccountSlice';
import ImageInput, {dataUrlToFile} from '../../components/imageInput/imageInput';
import useAppNavigation from '../../hooks/useAppNavigation';
import AppPressable from '../../components/pressables/pressableElement';
import {ErrorType} from '../../constants/typesConstants';
import {useAppDispatch} from '../../store';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../components/title/title';
import Input, {INPUT_TYPE_NUMBER, INPUT_TYPE_TEXT} from '../../components/input/input';
import {JUMIA_CONNECT_BANK} from '../../constants/screenConstants';

const JumiaBankAccountInformation: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    // User info
    const [bankName, setBankName] = useState<string | number | boolean>('0');
    const [bankAccountName, setBankAccountName] = useState('');
    const [bankAccountNumber, setBankAccountNumber] = useState('');
    const [bvn, setBvn] = useState('');
    const [idDocument, setIdDocument] = useState('');
    const [errors, setErrors] = useState<ErrorType>();

    // VALIDATE FINANCIAL BANK ACCOUNT FORM DATA - SAVE
    const submitForm = async () => {
        const payload: JumiaFinancialInformationPayload = {
            bank_name: bankName,
            bank_account_name: bankAccountName,
            bank_account_number: bankAccountNumber,
            bvn,
            identity_document: await dataUrlToFile(idDocument, 'id_document.png'),
        };

        const formDataPayload = new FormData();
        Object.entries(payload).forEach((entry) => {
            formDataPayload.append(entry[0], entry[1]);
        });

        const result = await dispatch(submitJumiaFinancialInformation(formDataPayload));
        if (isFulfilled(result)) {
            navigation.navigate(JUMIA_CONNECT_BANK);
        } else {
            setErrors(result.payload);
        }
    };

    const bvnDialCall = () => {
        let bvnPhoneNumber = '*565*0#';
        if (Platform.OS !== 'web') {
            bvnPhoneNumber = `tel:${'*565*0%23'}`;
        }
        Linking.openURL(bvnPhoneNumber);
    };
    return (
        <>
            <View style={theme.styles.itemCentered}>
                <Logo fixedSize />
            </View>
            {errors && (
                <View style={theme.styles.itemCentered}>
                    <Title
                        text={`${DEFAULT_ERROR_MESSAGE} ${
                            getError('non_field_errors', errors) ? getError('non_field_errors', errors) : ''
                        }`}
                        otherColor={theme.colors.COLOR_CRITICAL}
                        titleType={TEXT_TYPE_SUBTITLE}
                    />
                </View>
            )}
            <View>
                {/* BVN */}
                <View style={theme.styles.biggerMarginBottom}>
                    <Input
                        type={INPUT_TYPE_NUMBER}
                        label="BVN Number"
                        placeholder="BVN"
                        setValue={setBvn}
                        value={bvn}
                        error={getError('bvn', errors)}
                        required={false}
                        tip=""
                    />
                    <View>
                        <Title text="How to know your BVN?" titleType={TEXT_TYPE_SUBTITLE} />
                        <AppPressable
                            onPress={Platform.OS === 'web' ? () => {} : bvnDialCall}
                            eventName="tap_call_carrier"
                        >
                            <Title
                                titleType={TEXT_TYPE_SUBTITLE}
                                otherColor={theme.colors.COLOR_BLUE}
                                text="Dial *565*0# (might be charged by carrier)"
                            />
                        </AppPressable>
                    </View>
                </View>
                <View style={theme.styles.contentMarginTop}>
                    <Title text="Main bank account" titleType={TEXT_TYPE_TITLE} />
                </View>
                {/* Bank name */}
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
                {/* Bank account name */}
                <Input
                    type={INPUT_TYPE_TEXT}
                    label="Bank Account Name"
                    placeholder="Bank Account Name"
                    setValue={setBankAccountName}
                    error={getError('bank_account_name', errors)}
                    tip=""
                    required
                    value={bankAccountName}
                />
                {/* ID Document */}
                <ImageInput
                    subtitle="Your ID document must be readable and completely visible."
                    toUploadTitle="UPLOAD ID DOCUMENT"
                    image={idDocument}
                    setImage={setIdDocument}
                    error={getError('identity_document', errors)}
                />
                <PrimaryButton title="Submit" onPress={submitForm} eventName="tap_bankPartner_save" />
            </View>
        </>
    );
};

export default JumiaBankAccountInformation;
