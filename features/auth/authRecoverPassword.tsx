import React, {useEffect, useState} from 'react';
import {View, Text, Platform} from 'react-native';

import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import LabelButton from '../../components/labelButton/labelButton';
import {getError} from '../../utils/utils';
import {recoverPassword, RecoverPasswordPayload, resetAuthSlice, setAuthMessage} from './authSlice';
import {SIGN_IN_SCREEN} from '../../constants/screenConstants';
import {ErrorType} from '../../constants/typesConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch} from '../../store';
import Input, {INPUT_TYPE_EMAIL} from '../../components/input/input';
import styles from './authStyles';

const RecoverPassword: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const [errors, setErrors] = useState<ErrorType>();
    const [email, setEmail] = useState('');

    useEffect(() => {
        dispatch(resetAuthSlice());
    }, []);

    const performRecoverPassword = async () => {
        const payload: RecoverPasswordPayload = {email};
        const result = await dispatch(recoverPassword(payload));
        if (isFulfilled(result)) {
            dispatch(
                setAuthMessage({
                    message: 'Please check your email and click on the provided link to reset your password.',
                }),
            );
            navigation.replace(SIGN_IN_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    return (
        <NavContainer
            errors={errors}
            withLogo
            titleText="Forgot Password"
            subTitleText="We will send you an email so you can change your password"
            titleBold
        >
            <View>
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
                <View style={[theme.styles.buttonWrapper]}>
                    <PrimaryButton
                        disabled={false}
                        title="Recover password"
                        onPress={performRecoverPassword}
                        eventName="tap_recoverPassword_recoverPassword"
                    />
                </View>
                <View>
                    <View style={[theme.styles.buttonWrapper, styles.fixRight]}>
                        <Text style={[theme.styles.otherTextStyle, {flex: 1, textAlign: 'right'}]}>
                            Already have an account?
                        </Text>
                        <View style={[{flex: 0.6, marginLeft: 5}, Platform.OS === 'web' ? styles.webLineHeight : null]}>
                            <LabelButton
                                title="Login"
                                onPress={() => navigation.replace(SIGN_IN_SCREEN)}
                                disabled={false}
                                textColor={theme.colors.COLOR_PRIMARY}
                                eventName="tap_recoverPassword_login"
                                bold
                                underline
                            />
                        </View>
                    </View>
                </View>
            </View>
        </NavContainer>
    );
};

export default RecoverPassword;
