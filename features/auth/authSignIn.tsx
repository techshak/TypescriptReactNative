import React, {useState} from 'react';
import {Text, View, Platform} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import {login, PayloadType, setLoginOrRegister} from './authSlice';
import theme from '../../styles/theme';
import styles from './authStyles';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import LabelButton from '../../components/labelButton/labelButton';
import {getError} from '../../utils/utils';
import {useAnalytics, getFirebaseUserTokenId} from '../../utils/analytics/analytics';
import {APP_VERSION} from '../../constants/constants';
import {HOME_SCREEN, ESTIMATE_LOAN_SCREEN, RECOVER_PASSWORD_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import {ErrorType} from '../../constants/typesConstants';
import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../store';
import Input, {INPUT_TYPE_EMAIL, INPUT_TYPE_PASSWORD} from '../../components/input/input';

const SignIn: React.FC = () => {
    const {message, userEmail} = useAppSelector((state) => {
        return {
            message: state.auth.message,
            userEmail: state.auth.email,
        };
    });

    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const [errors, setErrors] = useState<ErrorType>();
    const [username, setUsername] = useState(userEmail);
    const [password, setPassword] = useState('');

    // TODO MOVE THIS TO MIDDLEWARE
    const {setUser} = useAnalytics();

    const performLogin = async () => {
        let result;
        if (Platform.OS !== 'web') {
            const payload: PayloadType = {
                email: username,
                password,
                app_version: APP_VERSION,
                firebase_id: await getFirebaseUserTokenId(),
            };
            dispatch(setLoginOrRegister());
            result = await dispatch(login(payload));
        } else {
            const payload: PayloadType = {
                email: username,
                password,
            };
            result = await dispatch(login(payload));
        }

        if (isFulfilled(result)) {
            setUser();
            navigation.navigate(HOME_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };
    return (
        <NavContainer
            withLogo
            titleBold
            titleText="Welcome Back"
            errors={errors}
            message={message}
            subTitleText="Login with the detail requested below."
            subTitleColor={theme.colors.COLOR_GRAY_DARK}
        >
            <View>
                <Input
                    type={INPUT_TYPE_EMAIL}
                    label="Email"
                    placeholder="Your email"
                    setValue={setUsername}
                    value={username}
                    error={getError('email', errors)}
                    tip=""
                    required
                />
                <Input
                    type={INPUT_TYPE_PASSWORD}
                    placeholder="Password"
                    setValue={setPassword}
                    value={password}
                    tip=""
                    error={getError('password', errors)}
                    required
                />
                <View
                    style={{
                        flexDirection: 'row',
                        marginBottom: 5,
                    }}
                >
                    <View
                        style={[
                            theme.styles.flexOne,
                            styles.authFlexEnd,
                            Platform.OS === 'web' ? styles.webLineHeight : null,
                        ]}
                    >
                        <LabelButton
                            title="Forgot Password?"
                            textColor={theme.colors.COLOR_PRIMARY}
                            onPress={() => navigation.navigate(RECOVER_PASSWORD_SCREEN)}
                            disabled={false}
                            eventName="tap_signIn_recoverPassword"
                            bold
                        />
                    </View>
                </View>
                <View>
                    <View style={[theme.styles.buttonWrapper]}>
                        <PrimaryButton
                            disabled={false}
                            title="Login"
                            onPress={performLogin}
                            eventName="tap_signIn_login"
                        />
                    </View>
                    <View style={[theme.styles.buttonWrapper]}>
                        <Text style={[theme.styles.otherTextStyle, {flex: 0.9, textAlign: 'right'}]}>
                            New to Lendigo?
                        </Text>
                        <View
                            style={[
                                theme.styles.flexOne,
                                {marginLeft: 8},
                                Platform.OS === 'web' ? styles.webLineHeight : null,
                            ]}
                        >
                            <LabelButton
                                title="Create Account"
                                onPress={() => navigation.navigate(ESTIMATE_LOAN_SCREEN)}
                                disabled={false}
                                textColor={theme.colors.COLOR_PRIMARY}
                                bold
                                underline
                                eventName="tap_signIn_createAccount"
                            />
                        </View>
                    </View>
                </View>
            </View>
        </NavContainer>
    );
};

export default SignIn;
