import React, {useState} from 'react';
import {isFulfilled} from '@reduxjs/toolkit';
import {ErrorType} from '../../../constants/typesConstants';
import {useAppDispatch} from '../../../store';
import {HOME_SCREEN} from '../../../constants/screenConstants';
import {submitOnboardingBusiness} from '../onboardingUtils';
import {ScrollView, View} from 'react-native';
import CheckInput from '../../../components/checkInput/checkInput';
import PickerInput from '../../../components/pickerInput/pickerInput';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import theme from '../../../styles/theme';
import {businessOperationsChoices, businessTypeChoices, industryChoices, yesNoChoices} from '../../../utils/choices';
import {databaseDateFormat, getError} from '../../../utils/utils';
import styles from '../../profile/profileStyles';
import {getLga, getStates} from '../../../utils/states';
import useGetUpdates from '../../../hooks/useGetUpdates';
import useAppNavigation from '../../../hooks/useAppNavigation';
import Input, {INPUT_TYPE_DATE, INPUT_TYPE_TEXT} from '../../../components/input/input';
import NavContainer from '../../../components/navContainer/navContainer';

const OnboardingBusinessInformation: React.FC = () => {
    useGetUpdates();
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const [errors, setErrors] = useState<ErrorType>();

    const [businessName, setBusinessName] = useState('');
    const [industry, setIndustry] = useState<string | number | boolean>('');
    const [dateBusinessEstablishment, setDateBusinessEstablishment] = useState('');
    const [businessOperation, setBusinessOperations] = useState<string[]>([]);

    const [businessType, setBusinessType] = useState<string | number | boolean>('');
    const [businessRegistered, setBusinessRegistered] = useState<number | string | boolean>('');
    const [addressState, setAddress] = useState('');
    const [stateState, setState] = useState<string | number | boolean>('');
    const [lgaState, setLga] = useState<string | number | boolean>('');
    const [dateMovedIntoAddress, setDateMoved] = useState('');

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const payload = {
            // information
            business_name: businessName,
            business_sector: industry,
            business_date_of_incorporation: databaseDateFormat(dateBusinessEstablishment),
            business_activities: businessOperation,

            business_type: businessType,
            is_registered: businessRegistered,

            // business address details
            address: addressState,
            state: stateState,
            lga: lgaState,
            business_date_moved_address: databaseDateFormat(dateMovedIntoAddress),
        };
        // information details
        const result = await dispatch(submitOnboardingBusiness(payload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            navigation.navigate(HOME_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    return (
        <ScrollView>
            <NavContainer
                currentTab=""
                backArrow
                titleBold
                titleText="Business Information"
                subTitleText="Kindly provide the following information."
            >
                <View>
                    {/* Business Name */}
                    <Input
                        type={INPUT_TYPE_TEXT}
                        label="Business name"
                        placeholder="Business name"
                        setValue={setBusinessName}
                        error={getError('business_name', errors)}
                        tip=""
                        required
                        value={businessName}
                    />
                    {/* Industry */}
                    <PickerInput
                        choices={industryChoices}
                        label="Industry"
                        selected={industry}
                        setSelected={setIndustry}
                        error={getError('business_sector', errors)}
                    />
                    {/* Date of business establishment */}
                    <Input
                        type={INPUT_TYPE_DATE}
                        label="Date of business establishment"
                        setValue={setDateBusinessEstablishment}
                        value={dateBusinessEstablishment}
                        error={getError('business_date_of_incorporation', errors)}
                        required={false}
                        tip=""
                    />
                    <View
                        style={[
                            theme.styles.checkboxWrapper,
                            styles.additionalMarginTop,
                            theme.styles.biggerMarginBottom,
                        ]}
                    >
                        {/* Business Operations */}
                        <CheckInput
                            label="BUSINESS OPERATIONS"
                            choices={businessOperationsChoices}
                            setSelected={setBusinessOperations}
                            selected={businessOperation}
                            error={getError('business_activities', errors)}
                            required={false}
                            tip=""
                        />
                    </View>
                    {/* Business Type */}
                    <PickerInput
                        label="Business type"
                        choices={businessTypeChoices}
                        setSelected={setBusinessType}
                        selected={businessType}
                        error={getError('business_type', errors)}
                        required={false}
                        tip=""
                    />
                    {/* Business Registered */}
                    <PickerInput
                        label="Business registered"
                        choices={yesNoChoices}
                        setSelected={setBusinessRegistered}
                        selected={businessRegistered}
                        error={getError('gender', errors)}
                        required={true}
                        tip=""
                    />
                    {/* Address */}
                    <Input
                        type={INPUT_TYPE_TEXT}
                        label="Address"
                        placeholder="Address"
                        setValue={setAddress}
                        error={getError('address', errors)}
                        tip=""
                        required
                        value={addressState}
                    />
                    {/* state */}
                    <PickerInput
                        choices={getStates()}
                        label="State"
                        selected={stateState}
                        setSelected={setState}
                        error={getError('state', errors)}
                    />
                    {/* Local Government Area */}
                    <PickerInput
                        choices={getLga(stateState.toString())}
                        label="Local government area"
                        selected={lgaState}
                        setSelected={setLga}
                        error={getError('lga', errors)}
                    />
                    <View style={theme.styles.biggerMarginBottom}>
                        {/* Date moved to this address */}
                        <Input
                            type={INPUT_TYPE_DATE}
                            label="When did the company move to this address?"
                            setValue={setDateMoved}
                            value={dateMovedIntoAddress}
                            error={getError('business_date_moved_address', errors)}
                            required={false}
                            tip=""
                        />
                    </View>
                    <PrimaryButton
                        title="Save"
                        onPress={submitForm}
                        disabled={false}
                        eventName="tap_businessInformation_save"
                    />
                </View>
            </NavContainer>
        </ScrollView>
    );
};

export default OnboardingBusinessInformation;
