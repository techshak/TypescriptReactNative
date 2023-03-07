import React, {useEffect, useState} from 'react';
import {View} from 'react-native';

// import {faArrowLeft, faInfoCircle} from '@fortawesome/free-solid-svg-icons';

import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import {submitPersonalContacts, PersonalContactsPayload} from './personalContactsSlice';
import Icon from '../../../components/icon/icon';
import {PROFILE_MENU_SCREEN} from '../../../constants/screenConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import {ErrorType} from '../../../constants/typesConstants';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import Spinner from '../../../components/spinner/spinner';
import {useAppDispatch, useAppSelector} from '../../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import Input, {INPUT_TYPE_EMAIL, INPUT_TYPE_PHONE} from '../../../components/input/input';
import {getError} from '../../../utils/utils';
import WarningCard from '../../../components/warningCard/warningCard';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

const PersonalContacts: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const {emailAuth, phoneNumberAuth, userData} = useAppSelector((state) => ({
        emailAuth: state.auth.email,
        phoneNumberAuth: state.auth.phone_number,
        userData: state.home.user_data,
    }));

    const [errors, setErrors] = useState<ErrorType>();
    const [emailState, setEmail] = useState(emailAuth);
    const [phoneNumber, setPhoneNumber] = useState(phoneNumberAuth);

    useEffect(() => {
        setEmail(emailAuth);
        setPhoneNumber(phoneNumberAuth);
    }, [userData]);

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const payload: PersonalContactsPayload = {
            email: emailState,
            phone_number: phoneNumber,
        };
        const result = await dispatch(submitPersonalContacts(payload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            navigation.navigate(PROFILE_MENU_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    let content = <Spinner />;

    if (userData) {
        content = (
            <View>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                        eventName="tap_personalContacts_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Contacts" />
                    </View>
                </View>
                <View>
                    {/* Email */}
                    <Input
                        type={INPUT_TYPE_EMAIL}
                        label="Your email"
                        placeholder="Your email"
                        setValue={setEmail}
                        error={getError('email', errors)}
                        tip=""
                        required
                        value={emailState}
                    />
                    {getError('email_validated', errors) === '0' && (
                        <WarningCard
                            message="Your email isn't validated."
                            subMessage="For your account security, please access your email address and VALIDATE EMAIL"
                            onPress={() => {}}
                            iconName={'faInfoCircle'}
                            messageColor={theme.colors.COLOR_BLACK}
                            eventName="tap_email_is_not_validated"
                        />
                    )}
                    <View style={theme.styles.biggerMarginBottom}>
                        {/* Phone Number */}
                        <Input
                            type={INPUT_TYPE_PHONE}
                            label="Your phone number"
                            setValue={setPhoneNumber}
                            error={getError('phone_number', errors)}
                            required={false}
                            tip=""
                            value={phoneNumber}
                        />
                    </View>
                    <PrimaryButton
                        title="Save"
                        onPress={submitForm}
                        disabled={false}
                        eventName="tap_personalContacts_save"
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

export default PersonalContacts;
