import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import {PersonalInformationPayload, submitPersonalInformation} from './personalInformationSlice';
import Icon from '../../../components/icon/icon';
import {PROFILE_MENU_SCREEN} from '../../../constants/screenConstants';
import {ErrorType} from '../../../constants/typesConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import Spinner from '../../../components/spinner/spinner';
import {useAppDispatch, useAppSelector} from '../../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import {databaseDateFormat, displayDate, getError} from '../../../utils/utils';
import ImageInput from '../../../components/imageInput/imageInput';
import {
    educationalChoices,
    familySizeChoices,
    genderChoices,
    maritalChoices,
    titleChoices,
} from '../../../utils/choices';
import Input, {INPUT_TYPE_DATE, INPUT_TYPE_TEXT} from '../../../components/input/input';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import PickerInput from '../../../components/pickerInput/pickerInput';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

const PersonalInformation: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const userData = useAppSelector((state) => state.home.user_data);

    const [titleStatus, setTitle] = useState<string | number | boolean>(
        userData.personal_information ? userData.personal_information.title : '',
    );
    const [firstName, setFirstName] = useState(
        userData.personal_information ? userData.personal_information.first_name : '',
    );
    const [lastName, setLastName] = useState(
        userData.personal_information ? userData.personal_information.last_name : '',
    );
    const [gender, setGender] = useState<string | number | boolean>(
        userData.personal_information ? userData.personal_information.gender : '',
    );
    const [dateOfBirth, setDateOfBirth] = useState(
        userData.personal_information ? displayDate(userData.personal_information.date_of_birth) : '',
    );
    const [maritalStatus, setMaritalStatus] = useState<string | number | boolean>(
        userData.personal_information ? userData.personal_information.marital_status : '',
    );
    const [numberDependents, setNumberDependents] = useState<string | number | boolean>(
        userData.personal_information ? userData.personal_information.number_of_dependents : '',
    );
    const [educationalBackground, setEducationalBackground] = useState<string | number | boolean>(
        userData.personal_information ? userData.personal_information.educational_background : '',
    );
    const [profilePhoto, setProfilePhoto] = useState<File | undefined>(
        userData.personal_information ? userData.personal_information.profile_photo : undefined,
    );

    const [errors, setErrors] = useState<ErrorType>();

    useEffect(() => {
        setTitle(userData.personal_information ? userData.personal_information.title : '');
        setFirstName(userData.personal_information ? userData.personal_information.first_name : '');
        setLastName(userData.personal_information ? userData.personal_information.last_name : '');
        setGender(userData.personal_information ? userData.personal_information.gender : '');
        setDateOfBirth(userData.personal_information ? displayDate(userData.personal_information.date_of_birth) : '');
        setMaritalStatus(userData.personal_information ? userData.personal_information.marital_status : '');
        setNumberDependents(userData.personal_information ? userData.personal_information.number_of_dependents : '');
        setEducationalBackground(
            userData.personal_information ? userData.personal_information.educational_background : '',
        );
        setProfilePhoto(userData.personal_information ? userData.personal_information.profile_photo : undefined);
    }, [userData]);

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const payload: PersonalInformationPayload = {
            title: titleStatus,
            first_name: firstName,
            last_name: lastName,
            gender,
            date_of_birth: databaseDateFormat(dateOfBirth),
            marital_status: maritalStatus,
            number_of_dependents: numberDependents,
            educational_background: educationalBackground,
            profile_photo: profilePhoto!,
        };
        const formDataPayload = new FormData();
        Object.entries(payload).forEach((entry) => {
            formDataPayload.append(entry[0], entry[1]);
        });
        const result = await dispatch(submitPersonalInformation(formDataPayload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            navigation.navigate(PROFILE_MENU_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    let content = <Spinner />;

    if (userData.personal_information) {
        content = (
            <View style={{paddingBottom: 40}}>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                        eventName="tap_personalInformation_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Personal information" />
                    </View>
                </View>
                <View>
                    {/* Profile Picture */}
                    <ImageInput
                        typeAvatar
                        toUploadTitle="UPLOAD PHOTO"
                        image={profilePhoto || ''}
                        setImage={setProfilePhoto}
                        error={getError('profile_photo', errors)}
                    />
                    {/* title */}
                    <PickerInput
                        choices={titleChoices}
                        label="Title"
                        selected={titleStatus || ''}
                        setSelected={setTitle}
                        error={getError('title', errors)}
                        optional
                    />
                    {/* First Name */}
                    <Input
                        type={INPUT_TYPE_TEXT}
                        label="First name"
                        placeholder="First name"
                        setValue={setFirstName}
                        value={firstName}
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
                        value={lastName}
                        error={getError('last_name', errors)}
                        tip=""
                        required
                    />
                    {/* Gender */}
                    <PickerInput
                        label="Gender"
                        choices={genderChoices}
                        setSelected={setGender}
                        selected={gender || ''}
                        error={getError('gender', errors)}
                        required={false}
                        tip=""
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
                    {/* Marital Status */}
                    <PickerInput
                        label="Marital status"
                        choices={maritalChoices}
                        setSelected={setMaritalStatus}
                        selected={maritalStatus || ''}
                        error={getError('marital_status', errors)}
                        required={false}
                        tip=""
                    />
                    {/* Number of dependents */}
                    <PickerInput
                        choices={familySizeChoices}
                        label="Number of dependents"
                        setSelected={setNumberDependents}
                        selected={numberDependents || ''}
                        error={getError('number_of_dependents', errors)}
                        required={false}
                        tip=""
                    />
                    <View style={theme.styles.inputMarginBottom}>
                        {/* Educational Background */}
                        <PickerInput
                            choices={educationalChoices}
                            label="Educational background"
                            setSelected={setEducationalBackground}
                            selected={educationalBackground || ''}
                            error={getError('educational_background', errors)}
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
            </View>
        );
    }

    return (
        <NavContainer errors={errors}>
            {content}
        </NavContainer>
    );
};

export default PersonalInformation;
