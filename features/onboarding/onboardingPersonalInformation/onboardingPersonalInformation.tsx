import React, {useState} from 'react';
import {isFulfilled} from '@reduxjs/toolkit';
import {ONBOARDING_BUSINESS_INFORMATION_SCREEN} from '../../../constants/screenConstants';
import {ErrorType} from '../../../constants/typesConstants';
import ImageInput from '../../../components/imageInput/imageInput';
import AppPressable from '../../../components/pressables/pressableElement';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import theme from '../../../styles/theme';
import {typeDocumentChoices} from '../../../utils/choices';
import {getLga, getStates} from '../../../utils/states';
import {useAppDispatch, useAppSelector} from '../../../store';
import {submitOnboardingProfile, SubmitOnboardingProfilePayload} from '../onboardingUtils';
import {databaseDateFormat, getError} from '../../../utils/utils';
import {Linking, Platform, ScrollView, View} from 'react-native';
import useGetUpdates from '../../../hooks/useGetUpdates';
import useAppNavigation from '../../../hooks/useAppNavigation';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import Input, {INPUT_TYPE_DATE, INPUT_TYPE_NUMBER, INPUT_TYPE_TEXT} from '../../../components/input/input';
import PickerInput from '../../../components/pickerInput/pickerInput';
import NavContainer from '../../../components/navContainer/navContainer';

export interface PersonalCompiledInformationPayload {
    gender: string | number | boolean;
    date_of_birth: string;
}

const OnboardingPersonalInformation: React.FC = () => {
    useGetUpdates();
    const {userData, firstName, lastName} = useAppSelector((state) => ({
        firstName: state.auth.first_name,
        lastName: state.auth.last_name,
        userData: state.home.user_data,
    }));
    const navigation = useAppNavigation();
    const dispatch = useAppDispatch();

    const [errors, setErrors] = useState<ErrorType>();
    const [firstNameLocal, setFirstName] = useState(firstName);
    const [lastNameLocal, setLastName] = useState(lastName);
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [profilePhoto, setProfilePhoto] = useState('');
    const [bvnState, setBvn] = useState('');
    const [typeId, setTypeId] = useState<string | number | boolean>('');
    const [idNumber, setIdNumber] = useState('');
    const [idDocument, setIdDocument] = useState('');

    const [addressState, setAddress] = useState('');
    const [stateState, setState] = useState<string | number | boolean>('');
    const [lgaState, setLga] = useState<string | number | boolean>('');
    const [dateMovedIntoAddress, setDateMoved] = useState('');

    const bvndialCall = () => {
        let bvnPhoneNumber = '*565*0#';
        if (Platform.OS !== 'web') {
            bvnPhoneNumber = `tel:${'*565*0%23'}`;
        }
        Linking.openURL(bvnPhoneNumber);
    };

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const payload: SubmitOnboardingProfilePayload = {
            // information
            first_name: firstName,
            last_name: lastName,
            date_of_birth: databaseDateFormat(dateOfBirth),
            profile_photo: profilePhoto,

            // indentification details
            bvn: bvnState,
            nigeria_identification_type: typeId,
            identification_number: idNumber,
            identity_document: idDocument,

            // residential details
            address: 'addressState',
            state: stateState,
            lga: lgaState,
            date_moved_address: databaseDateFormat(dateMovedIntoAddress),
        };

        const formDataPayload = new FormData();
        Object.entries(payload).forEach((entry) => {
            formDataPayload.append(entry[0], entry[1]);
        });

        const result = await dispatch(submitOnboardingProfile(formDataPayload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            navigation.navigate(ONBOARDING_BUSINESS_INFORMATION_SCREEN);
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
                titleText="Personal Information"
                subTitleText="Kindly provide the following information."
            >
                <View>
                    {/* TODO FIX IMAGEINPUT */}
                    <ImageInput
                        typeAvatar
                        toUploadTitle="Upload a Photo"
                        image={profilePhoto}
                        setImage={setProfilePhoto}
                        error={getError('profile_photo', errors)}
                    />
                    {/* First Name */}
                    <Input
                        type={INPUT_TYPE_TEXT}
                        label="First name"
                        placeholder="First name"
                        setValue={setFirstName}
                        value={
                            userData.personal_information ? userData.personal_information.first_name : firstNameLocal
                        }
                        error={getError('first_name', errors)}
                        tip=""
                        required
                    />
                    {/* Last Name */}
                    <Input
                        type={INPUT_TYPE_TEXT}
                        label="Last name"
                        placeholder="Last name"
                        setValue={setLastName}
                        value={userData.personal_information ? userData.personal_information.last_name : lastNameLocal}
                        error={getError('last_name', errors)}
                        tip=""
                        required
                    />
                    <View style={theme.styles.biggerMarginBottom}>
                        {/* Date of Birth */}
                        <Input
                            type={INPUT_TYPE_DATE}
                            label="Date of birth"
                            setValue={setDateOfBirth}
                            value={dateOfBirth}
                            error={getError('date_of_birth', errors)}
                            required={false}
                            tip=""
                        />
                    </View>
                    <View>
                        <Input
                            type={INPUT_TYPE_NUMBER}
                            label="BVN"
                            placeholder="BVN"
                            setValue={setBvn}
                            value={bvnState}
                            error={getError('bvn', errors)}
                            required={false}
                            tip=""
                        />
                        <View style={theme.styles.inputMarginBottom}>
                            <Title titleType={TEXT_TYPE_SUBTITLE} text="How to know your BVN?" />
                            <AppPressable
                                onPress={Platform.OS === 'web' ? () => {} : bvndialCall}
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
                    {/* Type of ID document */}
                    <PickerInput
                        label="Type of ID document"
                        choices={typeDocumentChoices}
                        setSelected={setTypeId}
                        selected={typeId}
                        error={getError('nigeria_identification_type', errors)}
                        required={false}
                        tip=""
                    />
                    {/* ID Document Number */}
                    <Input
                        type={INPUT_TYPE_NUMBER}
                        label="ID number"
                        placeholder="ID number"
                        setValue={setIdNumber}
                        value={idNumber}
                        error={getError('identification_number', errors)}
                        required={false}
                        tip=""
                    />
                    {/* ID Document */}
                    {/* <ImageInput
                        toUploadTitle="UPLOAD ID DOCUMENT"
                        image={idDocument}
                        setImage={setIdDocument}
                        error={getError('identity_document', errors)}
                    /> */}
                    <ImageInput
                        toUploadTitle="Upload ID Document"
                        image={idDocument}
                        setImage={setIdDocument}
                        error={getError('identity_document', errors)}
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
                        label="State"
                        choices={getStates()}
                        setSelected={setState}
                        selected={stateState}
                        error={getError('state', errors)}
                    />
                    {/* Local Government Area */}
                    <PickerInput
                        label="Local government area"
                        choices={getLga(stateState.toString())}
                        setSelected={setLga}
                        selected={lgaState}
                        error={getError('lga', errors)}
                    />
                    <View style={theme.styles.biggerMarginBottom}>
                        {/* Date moved to this address */}
                        <Input
                            type={INPUT_TYPE_DATE}
                            label="When did you move to this address?"
                            setValue={setDateMoved}
                            value={dateMovedIntoAddress}
                            error={getError('date_moved_address', errors)}
                            required={false}
                            tip=""
                        />
                    </View>
                    <PrimaryButton
                        title="Save"
                        onPress={submitForm}
                        disabled={false}
                        eventName="tap_personalInformation_save"
                    />
                </View>
            </NavContainer>
        </ScrollView>
    );
};

export default OnboardingPersonalInformation;
