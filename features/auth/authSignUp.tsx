import React, {useState} from 'react';
import {View, Text, Platform, ScrollView} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import styles from './authStyles';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import LabelButton from '../../components/labelButton/labelButton';
import PickerInput from '../../components/pickerInput/pickerInput';
import {formatNumber, getError} from '../../utils/utils';
import {signUp, setLoginOrRegister, SignUpPayload} from './authSlice';
import {EmailDuplicated} from '../../components/homeWarningCards/warnings';
import {useAnalytics, getFirebaseUserTokenId} from '../../utils/analytics/analytics';
import {APP_VERSION, NAIRA_SYMBOL} from '../../constants/constants';
import {leadChoices} from '../../utils/choices';
import {CREATE_ACCOUNT_SCREEN, SIGN_IN_SCREEN} from '../../constants/screenConstants';
import {ErrorType} from '../../constants/typesConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import openExternalLink from '../../components/openExternalLink/openExternalLink';
import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../components/title/title';
import Input, {
    INPUT_TYPE_EMAIL,
    INPUT_TYPE_PASSWORD,
    INPUT_TYPE_PHONE,
    INPUT_TYPE_TEXT,
} from '../../components/input/input';

const CreateAccount: React.FC = () => {
    const {userEmail, loanEstimate} = useAppSelector((state) => {
        return {
            userEmail: state.auth.email,
            loanEstimate: state.auth.loan_estimate,
        };
    });

    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const [errors, setErrors] = useState<ErrorType>();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState(userEmail);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    // eslint-disable-next-line
    const [lead, setLead] = useState<string | number | any>('');

    const {logEventWithExtraProperties, setUser} = useAnalytics();

    const performCreateAccount = async () => {
        let result;
        if (Platform.OS !== 'web' && confirmPassword === password) {
            const payload: SignUpPayload = {
                first_name: firstName,
                last_name: lastName,
                phone_number: phoneNumber,
                email,
                password,
                app_version: APP_VERSION,
                lead,
                firebase_id: await getFirebaseUserTokenId(),
            };
            dispatch(setLoginOrRegister());
            result = await dispatch(signUp(payload));
        } else {
            const payload: SignUpPayload = {
                first_name: firstName,
                last_name: lastName,
                phone_number: phoneNumber,
                email,
                password,
                lead,
            };
            result = await dispatch(signUp(payload));
            if (isFulfilled(result)) {
                logEventWithExtraProperties('api_signUp_success', {
                    lead: leadChoices[lead].label,
                });
                setUser();
            } else {
                setErrors(result.payload);
            }
        }
    };

    return (
        <ScrollView>
            <NavContainer
                errors={errors}
                backArrow
                titleText="Create Account"
                subTitleText={`You may be eligible for a loan of ${NAIRA_SYMBOL}${formatNumber(loanEstimate)}`}
                subTitleColor={theme.colors.COLOR_PRIMARY}
                titleBold
                otherComponents={
                    <View style={[theme.styles.subInputMarginLeft, theme.styles.inputMarginBottom]}>
                        <Title
                            titleType={TEXT_TYPE_SUBTITLE}
                            text="Complete your application so we can review it."
                            otherColor={theme.colors.COLOR_GRAY_DARK}
                        />
                    </View>
                }
            >
                <View>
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
                    <Input
                        type={INPUT_TYPE_TEXT}
                        label="Surname"
                        placeholder="Surname"
                        setValue={setLastName}
                        error={getError('last_name', errors)}
                        tip=""
                        required
                        value={lastName}
                    />
                    <Input
                        type={INPUT_TYPE_PHONE}
                        label="Phone Number"
                        setValue={setPhoneNumber}
                        error={getError('phone_number', errors)}
                        required={false}
                        tip=""
                        value={phoneNumber}
                    />
                    <View style={{marginTop: 15}}>
                        <Input
                            type={INPUT_TYPE_EMAIL}
                            label="Your email"
                            placeholder="Your email"
                            setValue={setEmail}
                            error={getError('email', errors)}
                            tip=""
                            required
                            value={email}
                        />
                    </View>
                    <EmailDuplicated error={getError('email_duplicated', errors)} />
                    <Input
                        type={INPUT_TYPE_PASSWORD}
                        label='Password'
                        placeholder="Password (at least 8 characters)"
                        setValue={setPassword}
                        error={getError('password', errors)}
                        tip=""
                        required
                        value={password}
                    />
                    <Input
                        type={INPUT_TYPE_PASSWORD}
                        label='Confirm Password'
                        placeholder="Confirm Password (at least 8 characters)"
                        setValue={setConfirmPassword}
                        error={getError('password', errors)}
                        tip=""
                        required
                        value={confirmPassword}
                    />
                    <PickerInput
                        choices={leadChoices}
                        label="How did you hear about Lendigo?"
                        setSelected={setLead}
                        selected={lead || ''}
                        error={getError('lead', errors)}
                        required={false}
                        tip=""
                    />
                    <View style={[theme.styles.contentMarginTop]}>
                        <View style={theme.styles.itemCentered}>
                            <Title
                                titleType={TEXT_TYPE_SUBTITLE}
                                text='By clicking "CONTINUE", you agree with '
                                otherColor={theme.colors.COLOR_GRAY_DARK}
                            />
                        </View>
                        <View style={theme.styles.itemCentered}>
                            <LabelButton
                                title="LENDIGO'S TERMS OF SERVICE"
                                textColor={theme.colors.COLOR_PRIMARY}
                                // WRONG LINK
                                onPress={() =>
                                    openExternalLink({
                                        navigation,
                                        url: 'https://lendigo.ng/terms-conditions/',
                                        webViewData: {
                                            sourcePage: CREATE_ACCOUNT_SCREEN,
                                            sourceScreen: 'signUp',
                                            name: 'termsAndConditions',
                                            title: 'Terms and conditions',
                                        },
                                    })
                                }
                                underline
                                disabled={false}
                                eventName="tap_signUp_termsAndConditions"
                            />
                        </View>
                    </View>

                    <View style={[theme.styles.buttonWrapper]}>
                        <PrimaryButton
                            disabled={lead === -1}
                            title="Continue"
                            onPress={performCreateAccount}
                            eventName="tap_signUp_continue"
                        />
                    </View>
                    <View>
                        <View style={[theme.styles.buttonWrapper, styles.fixRight]}>
                            <Text style={[theme.styles.otherTextStyle, {flex: 1, textAlign: 'right'}]}>
                                Already have an account?
                            </Text>
                            <View
                                style={[
                                    {flex: 0.6, marginLeft: 5},
                                    Platform.OS === 'web' ? styles.webLineHeight : null,
                                ]}
                            >
                                <LabelButton
                                    title="Login"
                                    onPress={() => navigation.replace(SIGN_IN_SCREEN)}
                                    disabled={false}
                                    textColor={theme.colors.COLOR_PRIMARY}
                                    eventName="tap_signUp_login"
                                    bold
                                    underline
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </NavContainer>
        </ScrollView>
    );
};

export default CreateAccount;
