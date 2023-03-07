import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {isFulfilled, isRejectedWithValue} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import {getError} from '../../utils/utils';
import {createNowNowPassword, CreateNowNowPasswordPayload, getNowNowPassword, resetNowNowStore} from './authSlice';
import {ErrorType} from '../../constants/typesConstants';
import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../store';
import Input, {INPUT_TYPE_PASSWORD} from '../../components/input/input';
import Title, {TEXT_TYPE_SUBTITLE} from '../../components/title/title';

interface NowNowInvitationTypes {
    route: {
        params: {
            invitation_key: string;
        };
    };
}

const NowNowInvitation: React.FC<NowNowInvitationTypes> = ({route}) => {
    const {params} = route;
    const dispatch = useAppDispatch();

    const {validCode} = useAppSelector((state) => {
        return {
            validCode: state.auth.valid_code,
        };
    });

    const [validKey, setValidKey] = useState(false);
    // const [keyError, setValidKeyError] = useState<ErrorType>();
    const [password1, setPassword1] = useState('');
    const [password2, setPassword2] = useState('');
    const [errors, setErrors] = useState<ErrorType>();

    const invitation = async () => {
        const invitationKey = params ? params.invitation_key : '';
        const result = await dispatch(getNowNowPassword({invitationKey}));
        if (!isFulfilled(result)) {
            // setValidKeyError({...result.payload});
        }
    };

    // FETCH DATA
    useEffect(() => {
        dispatch(resetNowNowStore());
        invitation();
    }, []);

    // UPDATE FIELDS AFTER COME DATA FROM SERVER
    useEffect(() => {
        setValidKey(validCode);
    }, [validCode]);

    const submitForm = async () => {
        const invitationKey = params ? params.invitation_key : '';
        const payload: CreateNowNowPasswordPayload = {
            password_1: password1,
            password_2: password2,
            invitationKey,
        };
        const result = await dispatch(createNowNowPassword(payload));
        if (isRejectedWithValue(result) && result.payload) {
            setErrors(result.payload);
        }
    };

    return (
        <NavContainer centered titleText="Invitation registration">
            {validKey ? (
                <View>
                    <Input
                        type={INPUT_TYPE_PASSWORD}
                        placeholder="Password"
                        setValue={setPassword1}
                        error={getError('password_1', errors)}
                        tip=""
                        required
                        value={password1}
                    />
                    <Input
                        type={INPUT_TYPE_PASSWORD}
                        placeholder="Repeat password"
                        setValue={setPassword2}
                        error={getError('password_2', errors)}
                        tip=""
                        required
                        value={password2}
                    />
                    <PrimaryButton
                        disabled={false}
                        title="Save"
                        onPress={submitForm}
                        eventName="tap_nowNowRegister_submit"
                    />
                </View>
            ) : (
                <View style={theme.styles.itemCentered}>
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text={getError('', errors) || ''}
                        otherColor={theme.colors.COLOR_CRITICAL}
                    />
                </View>
            )}
        </NavContainer>
    );
};

export default NowNowInvitation;
