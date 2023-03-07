import React, {ReactNode, useState} from 'react';
import {View} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import WarningCardCritical from '../../components/warningCardCritical/warningCardCritical';
import {getError} from '../../utils/utils';
import {submitResetPassword, SubmitResetPasswordPayload} from './authSlice';
import {ErrorType} from '../../constants/typesConstants';
import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch} from '../../store';
import Input, {INPUT_TYPE_PASSWORD} from '../../components/input/input';

interface ResetProps {
    route: {
        params: {
            uid: string;
            token: string;
        };
    };
}

const ResetPassword: React.FC<ResetProps> = ({route}) => {
    const {params} = route;
    const dispatch = useAppDispatch();

    const [errors, setErrors] = useState<ErrorType>();
    const [newPassword1, setNewPassword1] = useState('');
    const [newPassword2, setNewPassword2] = useState('');

    let noMatch: ReactNode = null;

    const performResetPassword = async () => {
        const payload: SubmitResetPasswordPayload = {
            new_password_1: newPassword1,
            new_password_2: newPassword2,
            uid: params.uid,
            token: params.token,
        };
        if (newPassword1 === newPassword2) {
            const result = await dispatch(submitResetPassword(payload));
            if (!isFulfilled(result)) {
                setErrors(result.payload);
            }
        } else {
            noMatch = (
                <WarningCardCritical message="Passwords don't match." subMessage="" onPress={() => {}} eventName="" />
            );
        }
    };

    return (
        <NavContainer errors={errors} titleText="Please enter your new password twice." titleBold backArrow>
            {noMatch}
            {/* New Password */}
            <Input
                type={INPUT_TYPE_PASSWORD}
                placeholder="New password"
                setValue={setNewPassword1}
                error={getError('new_password_1', errors)}
                tip=""
                required
                value={newPassword1}
            />
            {/* New Password */}
            <Input
                type={INPUT_TYPE_PASSWORD}
                placeholder="Repeat new password"
                setValue={setNewPassword2}
                error={getError('new_password_2', errors)}
                tip=""
                required
                value={newPassword2}
            />
            <View>
                <View style={[theme.styles.buttonWrapper]}>
                    <PrimaryButton
                        disabled={false}
                        title="Change password"
                        onPress={performResetPassword}
                        eventName="tap_resetPassword_changePassword"
                    />
                </View>
            </View>
        </NavContainer>
    );
};

export default ResetPassword;
