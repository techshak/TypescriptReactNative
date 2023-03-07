import React, {useEffect, useState} from 'react';
import {Text, View, Platform} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import styles from './authStyles';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import LabelButton from '../../components/labelButton/labelButton';
import {getError, removeCommasNumber} from '../../utils/utils';
import {EmailDuplicated} from '../../components/homeWarningCards/warnings';
import {temporaryAccount, resetAuthSlice, TemporaryAccountPayload} from './authSlice';
import {CREATE_ACCOUNT_SCREEN, SIGN_IN_SCREEN} from '../../constants/screenConstants';
import {ErrorType} from '../../constants/typesConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch} from '../../store';
import Input, {INPUT_TYPE_EMAIL, INPUT_TYPE_MONEY} from '../../components/input/input';
import {NAIRA_SYMBOL} from '../../constants/constants';

const EstimateLoanImage = require('../../assets/images/At-work-Lendigo.png');

const EstimateLoan: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const [errors, setErrors] = useState<ErrorType>();
    const [email, setEmail] = useState('');
    const [monthlyRevenue, setMonthlyRevenue] = useState('');

    useEffect(() => {
        dispatch(resetAuthSlice());
    }, []);

    // Create temporary account
    const createTemporaryAccount = async () => {
        const payload: TemporaryAccountPayload = {
            email,
            monthly_revenue: removeCommasNumber(monthlyRevenue),
        };

        const result = await dispatch(temporaryAccount(payload));
        if (isFulfilled(result)) {
            navigation.navigate(CREATE_ACCOUNT_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    return (
        <NavContainer
            errors={errors}
            withLogo
            image={EstimateLoanImage}
            titleBold
            titleText="Apply for a Business Loan"
            subTitleColor={theme.colors.COLOR_GRAY_DARK}
            subTitleText="Start with an estimate of how much loan you can get for your business."
        >
            <View>
                {/* Monthly Revenue */}
                <Input
                    type={INPUT_TYPE_MONEY}
                    label={`${NAIRA_SYMBOL} Monthly revenue`}
                    placeholder={`${NAIRA_SYMBOL} Monthly revenue`}
                    setValue={setMonthlyRevenue}
                    error={getError('monthly_revenue', errors)}
                    tip=""
                    required
                    value={monthlyRevenue}
                />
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
                <EmailDuplicated error={getError('email_duplicated', errors)} />
                <View style={[theme.styles.buttonWrapper]}>
                    <PrimaryButton
                        disabled={false}
                        title="Get An Estimate"
                        onPress={createTemporaryAccount}
                        eventName="tap_estimateLoan_seeLoanEstimation"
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
                                eventName="tap_estimateLoan_login"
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

export default EstimateLoan;
