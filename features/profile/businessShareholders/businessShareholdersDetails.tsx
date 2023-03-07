import {isFulfilled} from '@reduxjs/toolkit';
import React, {useState} from 'react';
import {View} from 'react-native';
import Input, {INPUT_TYPE_PHONE, INPUT_TYPE_TEXT} from '../../../components/input/input';
import PickerInput from '../../../components/pickerInput/pickerInput';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import {ErrorType} from '../../../constants/typesConstants';
import {useAppDispatch} from '../../../store';
import theme from '../../../styles/theme';
import {shareholderRoleChoices} from '../../../utils/choices';
import {getError} from '../../../utils/utils';
import {
    Shareholder,
    ShareholderPayload,
    submitBusinessShareholder,
} from '../businessOrganization/businessOrganizationSlice';
import {SHAREHOLDER_COMPONENT_LIST} from './businessShareholders';

interface BusinessShareholderDetailsProps {
    businessShareholder?: Shareholder;
    shareholders: Shareholder[];
    setShareholders: (shareholder: Shareholder[]) => void;
    setShowShareholdersComponent: (arg: string) => void;
    setSelectedShareholder: (shareholder: Shareholder | undefined) => void;
    errors?: ErrorType;
    setErrors: (errors: ErrorType | undefined) => void;
}

const BusinessShareholderDetails: React.FC<BusinessShareholderDetailsProps> = ({
    businessShareholder,
    shareholders,
    setShareholders,
    setShowShareholdersComponent,
    setSelectedShareholder,
    setErrors,
    errors,
}) => {
    const dispatch = useAppDispatch();

    const [shareholderFirstName, setShareholderFirstName] = useState(
        businessShareholder ? businessShareholder.first_name : '',
    );
    const [shareholderLastName, setShareholderLastName] = useState(
        businessShareholder ? businessShareholder.last_name : '',
    );
    const [shareholderPhoneNumber, setShareholderPhoneNumber] = useState(
        businessShareholder ? businessShareholder.phone_number : '',
    );
    const [shareholderEmail, setShareholderEmail] = useState(businessShareholder ? businessShareholder.email : '');
    const [shareholderRole, setShareholderRole] = useState<string | boolean | number>(
        businessShareholder ? businessShareholder.roles : '',
    );
    const [shareholderAddress, setShareholderAddress] = useState(
        businessShareholder ? businessShareholder.application_home_address : '',
    );

    const goBackToList = () => {
        setSelectedShareholder(undefined);
        setShowShareholdersComponent(SHAREHOLDER_COMPONENT_LIST);
    };

    // Add or Edit bank account
    const submitShareholderForm = async () => {
        const payload: ShareholderPayload = {
            user_id: businessShareholder ? businessShareholder.user_id : undefined,
            first_name: shareholderFirstName,
            last_name: shareholderLastName,
            phone_number: shareholderPhoneNumber,
            email: shareholderEmail,
            roles: shareholderRole,
            application_home_address: shareholderAddress,
        };
        const result = await dispatch(submitBusinessShareholder(payload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            if (payload.user_id) {
                setShareholders(
                    shareholders!.map((el) => {
                        if (el.user_id === payload.user_id) {
                            return result.payload;
                        }
                        return el;
                    }),
                );
            } else {
                setShareholders(shareholders!.concat(result.payload));
            }
            goBackToList();
        } else {
            setErrors(result.payload);
        }
    };

    return (
        <View>
            {/* Shareholder First Name */}
            <Input
                type={INPUT_TYPE_TEXT}
                label="Shareholder First Name"
                placeholder="Shareholder First Name"
                setValue={setShareholderFirstName}
                error={getError('first_name', errors)}
                tip=""
                required
                value={shareholderFirstName}
            />
            {/* Shareholder last name */}
            <Input
                type={INPUT_TYPE_TEXT}
                label="Shareholder Last Name"
                placeholder="Shareholder Last Name"
                setValue={setShareholderLastName}
                error={getError('last_name', errors)}
                tip=""
                required
                value={shareholderLastName}
            />
            <View style={theme.styles.biggerMarginBottom}>
                {/* Shareholder Phone number */}
                <Input
                    type={INPUT_TYPE_PHONE}
                    label="Shareholder Phone Number"
                    setValue={setShareholderPhoneNumber}
                    error={getError('phone_number', errors)}
                    required={false}
                    tip=""
                    value={shareholderPhoneNumber}
                />
            </View>
            {/* Shareholder Email */}
            <Input
                type={INPUT_TYPE_TEXT}
                label="Shareholder Email"
                placeholder="Shareholder Email"
                setValue={setShareholderEmail}
                error={getError('email', errors)}
                tip=""
                required
                value={shareholderEmail}
            />
            {/* Shareholder Role */}
            <PickerInput
                label="Shareholder Role"
                choices={shareholderRoleChoices}
                setSelected={setShareholderRole}
                selected={shareholderRole || ''}
                error={getError('roles', errors)}
                required={false}
                tip=""
            />
            {/* Shareholder Address */}
            <Input
                type={INPUT_TYPE_TEXT}
                label="Shareholder Address"
                placeholder="Shareholder Address"
                setValue={setShareholderAddress}
                error={getError('application_home_address', errors)}
                tip=""
                required
                value={shareholderAddress}
            />
            <View style={theme.styles.flexRow}>
                <PrimaryButton
                    title="SAVE SHAREHOLDER"
                    onPress={submitShareholderForm}
                    disabled={false}
                    eventName="tap_businessShareholder_save"
                />
            </View>
            <View style={theme.styles.flexRow}>
                <PrimaryButton
                    title="CANCEL"
                    onPress={goBackToList}
                    disabled={false}
                    eventName="tap_businessShareholder_cancel"
                    color={theme.colors.COLOR_GRAY}
                />
            </View>
        </View>
    );
};

export default BusinessShareholderDetails;
