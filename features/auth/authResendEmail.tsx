import React, {useState} from 'react';
import {View} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import {requestConfirmEmail} from './authSlice';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import {ErrorType} from '../../constants/typesConstants';
import NavContainer from '../../components/navContainer/navContainer';
import {getError} from '../../utils/utils';
import {useAppDispatch} from '../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../components/title/title';
import Input, {INPUT_TYPE_EMAIL} from '../../components/input/input';

const ResendEmailConfirmation: React.FC = () => {
    const dispatch = useAppDispatch();

    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<ErrorType>();
    const [email, setEmail] = useState('');

    const performSendEmailVerification = async () => {
        const result = await dispatch(requestConfirmEmail({email}));
        if (isFulfilled(result)) {
            setMessage(result.payload.message);
            setErrors(undefined);
        } else {
            setMessage('');
            setErrors(result.payload);
        }
    };

    return (
        <NavContainer
            errors={errors}
            backArrow
            titleText="Email Confirmation"
            subTitleText='Please provide the email to receive a new confirmation'
            subTitleColor={theme.colors.COLOR_GRAY_DARK}
            titleBold
        >
            <View>
                {!!message ? (
                        <View style={[
                            theme.styles.itemCentered,
                            theme.styles.biggerMarginBottom
                        ]}>
                            <Title titleType={TEXT_TYPE_SUBTITLE} otherColor={theme.colors.COLOR_PRIMARY} text={message} />
                        </View>
                    ) : (
                        <View />
                )}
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
                        title="Resend Email"
                        onPress={performSendEmailVerification}
                        eventName="tap_emailVerification_returnToApp"
                    />
                </View>
            </View>
        </NavContainer>
    );
};

export default ResendEmailConfirmation;
