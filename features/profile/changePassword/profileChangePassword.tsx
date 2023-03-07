import React, {ReactNode, useState} from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import {submitChangePassword} from './changePasswordSlice';
import {getError} from '../../../utils/utils';
import WarningCardCritical from '../../../components/warningCardCritical/warningCardCritical';
import Icon from '../../../components/icon/icon';
import {PROFILE_MENU_SCREEN, PROFILE_SCREEN} from '../../../constants/screenConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import {ErrorType} from '../../../constants/typesConstants';
import {useAppDispatch} from '../../../store';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../../components/title/title';
import Input, {INPUT_TYPE_PASSWORD} from '../../../components/input/input';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

const ChangePassword: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const [errors, setErrors] = useState<ErrorType>();
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword1, setNewPassword1] = useState('');
    const [newPassword2, setNewPassword2] = useState('');

    let noMatch: ReactNode = null;

    const submitForm = async () => {
        const payload = {
            password: currentPassword,
            new_password_1: newPassword1,
            new_password_2: newPassword2,
        };

        if (newPassword1 === newPassword2) {
            const result = await dispatch(submitChangePassword(payload));
            if (isFulfilled(result)) {
                navigation.navigate(PROFILE_MENU_SCREEN);
            } else {
                setErrors(result.payload);
            }
        } else {
            noMatch = (
                <WarningCardCritical message="Passwords don't match." subMessage="" onPress={() => {}} eventName="" />
            );
        }
    };

    return (
        <NavContainer errors={errors}>
            <View>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                        eventName="tap_changePassword_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Change Password" />
                    </View>
                </View>
                <View>
                    {/* Current Password */}
                    <Input
                        type={INPUT_TYPE_PASSWORD}
                        placeholder="Current password"
                        setValue={setCurrentPassword}
                        error={getError('current_password', errors)}
                        tip=""
                        required
                        value={currentPassword}
                    />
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
                    <PrimaryButton
                        disabled={false}
                        title="Save"
                        onPress={submitForm}
                        eventName="tap_changePassword_change"
                    />
                </View>
            </View>
        </NavContainer>
    );
};

export default ChangePassword;
