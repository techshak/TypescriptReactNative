import React, {useState} from 'react';
import {View, Linking, Platform} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import PickerInput from '../../components/pickerInput/pickerInput';
import {databaseDateFormat, getError} from '../../utils/utils';
import {genderChoices, titleChoices} from '../../utils/choices';
import {sendGuarantor, SendGuarantorPayload} from './loanApplicationSlice';
import {HOME_SCREEN} from '../../constants/screenConstants';
import AppPressable from '../../components/pressables/pressableElement';
import {ErrorType} from '../../constants/typesConstants';
import {useAppDispatch, useAppSelector} from '../../store';
import {showMessage} from '../home/homeSlice';
import useAppNavigation from '../../hooks/useAppNavigation';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../components/title/title';
import Input, {
    INPUT_TYPE_DATE,
    INPUT_TYPE_EMAIL,
    INPUT_TYPE_NUMBER,
    INPUT_TYPE_PHONE,
    INPUT_TYPE_TEXT,
} from '../../components/input/input';
import NavContainer from '../../components/navContainer/navContainer';

const LoanApplicationGuarantor: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const {loanApplicationId, messages} = useAppSelector((state) => ({
        loanApplicationId: state.home.ongoing_application
            ? state.home.ongoing_application.id
            : state.loanApplication.loan_application_id,
        messages: state.home.appMessages,
    }));

    const [title, setTitle] = useState<string | number | boolean>(0);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [gender, setGender] = useState<string | number | boolean>('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    // const [nin, setNin] = useState('');
    const [bvnState, setBvn] = useState('');
    // const [choiceState, setChoice] = useState(0);
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [errors, setErrors] = useState<ErrorType>();

    const submitForm = async () => {
        const payload: SendGuarantorPayload = {
            title,
            first_name: firstName,
            last_name: lastName,
            gender: gender,
            date_of_birth: databaseDateFormat(dateOfBirth),
            // nin,
            bvn: bvnState,
            email,
            phone_number: phoneNumber,
            loanApplicationId,
        };
        const result = await dispatch(sendGuarantor(payload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            if (messages) {
                // if has messasges it means is in the flow of the application
                dispatch(showMessage());
            } else {
                navigation.navigate(HOME_SCREEN);
            }
        } else {
            setErrors(result.payload);
        }
    };

    // useEffect(() => {
    //     if (isSucceeded) {
    //         navigation.replace(HOME_SCREEN);
    //     }
    // }, [loadingStatus]);

    // const dialCall = () => {
    //     let ninPhoneNumber = '*346#';
    //     if (Platform.OS !== 'web') {
    //         ninPhoneNumber = `tel:${'*346%23'}`;
    //     }
    //     Linking.openURL(ninPhoneNumber);
    // };
    const bvndialCall = () => {
        let bvnPhoneNumber = '*565*0#';
        if (Platform.OS !== 'web') {
            bvnPhoneNumber = `tel:${'*565*0%23'}`;
        }
        Linking.openURL(bvnPhoneNumber);
    };

    return (
        <NavContainer currentTab={HOME_SCREEN} errors={errors}>
            <View style={theme.styles.titleMarginLeft}>
                <Title titleType={TEXT_TYPE_TITLE} text="Guarantor" />
                <View style={theme.styles.verticalSpace}>
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text="For this loan application, we need to indicate a guarantor."
                    />
                </View>
            </View>
            {/* title */}
            <PickerInput
                choices={titleChoices}
                label=""
                setSelected={setTitle}
                selected={title}
                error={getError('title', errors)}
                optional
            />
            {/* First Name */}
            <Input
                type={INPUT_TYPE_TEXT}
                label="First name"
                placeholder="First name"
                setValue={setFirstName}
                error={getError('first_name', errors)}
                tip=""
                required
                value={firstName}
            />
            {/* Last Name */}
            <Input
                type={INPUT_TYPE_TEXT}
                label="Last name"
                placeholder="Last name"
                setValue={setLastName}
                error={getError('last_name', errors)}
                tip=""
                required
                value={lastName}
            />
            {/* Gender */}
            <PickerInput
                label="Gender"
                choices={genderChoices}
                setSelected={setGender}
                selected={gender}
                error={getError('gender', errors)}
                required={false}
                tip=""
            />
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
            {/* NIN HAS ISSUES, BVN OPTION ONLY FOR NOW */}
            {/* NIN OR BVN */}
            {/* <DualChoice
                    label="Please inform your NIN or BVN"
                    choice1={userValidationChoices.choice_nin.label}
                    choice1Val={userValidationChoices.choice_nin.value}
                    choice2={userValidationChoices.choice_bvn.label}
                    choice2Val={userValidationChoices.choice_bvn.value}
                    choice={choiceState}
                    setChoice={setChoice}
                    error={getError('choice', errors)}
                    tip=""
                    required
                />
                {choiceState === 1 ? (
                    <View>
                        <NumberInput
                            label="BVN"
                            placeholder="BVN"
                            setValue={setBvn}
                            value={bvnState}
                            error={getError('bvn', errors)}
                            required={false}
                            tip=""
                        />
                        <View>
                            <BlackSubtitleText subtitle="How to know your BVN?" />
                            <Pressable onPress={Platform.OS === 'web' ? null : bvndialCall}>
                                <SubtitleText
                                    otherColor={theme.colors.COLOR_BLUE}
                                    subtitle="Dial *565*0# (might be charged by carrier)"
                                />
                            </Pressable>
                        </View>
                    </View>
                ) : (
                    <View>
                        <NumberInput
                            label="NIN"
                            placeholder="NIN"
                            setValue={setNin}
                            value={nin}
                            error={getError('nin', errors)}
                            required={false}
                            tip=""
                        />
                        <View>
                            <BlackSubtitleText subtitle="How to know your NIN?" />
                            <Pressable onPress={Platform.OS === 'web' ? null : dialCall}>
                                <SubtitleText
                                    otherColor={theme.colors.COLOR_BLUE}
                                    subtitle={`Dial *346# (${NAIRA_SYMBOL}20 charge might be applied by carrier)`}
                                />
                            </Pressable>
                        </View>
                    </View>
                )} */}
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
                <View>
                    <Title titleType={TEXT_TYPE_SUBTITLE} text="How to know your BVN?" />
                    <AppPressable onPress={Platform.OS === 'web' ? () => {} : bvndialCall} eventName="tap_dial_carrier">
                        <Title
                            titleType={TEXT_TYPE_SUBTITLE}
                            otherColor={theme.colors.COLOR_BLUE}
                            text="Dial *565*0# (might be charged by carrier)"
                        />
                    </AppPressable>
                </View>
            </View>
            {/* Email */}
            <Input
                type={INPUT_TYPE_EMAIL}
                label="Email"
                placeholder="Email"
                setValue={setEmail}
                error={getError('email', errors)}
                tip=""
                required
                value={email}
            />
            {/* Phone Number */}
            <Input
                type={INPUT_TYPE_PHONE}
                label="Phone number"
                setValue={setPhoneNumber}
                error={getError('phone_number', errors)}
                required={false}
                tip=""
                value={phoneNumber}
            />

            <PrimaryButton
                disabled={!loanApplicationId}
                title="Continue"
                onPress={submitForm}
                eventName="tap_guarantor_submit"
            />
        </NavContainer>
    );
};

export default LoanApplicationGuarantor;
