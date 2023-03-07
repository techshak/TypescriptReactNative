import {useFocusEffect} from '@react-navigation/native';
import {isFulfilled} from '@reduxjs/toolkit';
import {useCallback} from 'react';
import {Platform} from 'react-native';
import {
    EMAIL_CONFIRMATION_PENDING_SCREEN,
    ONBOARDING_BUSINESS_INFORMATION_SCREEN,
    ONBOARDING_PERSONAL_INFORMATION_SCREEN,
} from '../constants/screenConstants';
import {logout, setMessageDisabledApp, setMessageOudatedApp} from '../features/auth/authSlice';
import {getUpdates} from '../features/home/homeSlice';
import {useAppDispatch, useAppSelector} from '../store';
import {getUserLocation} from '../utils/systemData';
import useAppNavigation from './useAppNavigation';

const useGetUpdates = () => {
    const navigation = useAppNavigation();
    const dispatch = useAppDispatch();
    const {userId, appVersionStatus} = useAppSelector((state) => ({
        userId: state.auth.id,
        appVersionStatus: state.auth.app_version_status,
    }));

    const getUpdateAux = async () => {
        const result = await dispatch(getUpdates());
        if (isFulfilled(result)) {
            if (!result.payload.user_data.email_confirmed) {
                navigation.navigate(EMAIL_CONFIRMATION_PENDING_SCREEN);
            } else if (!result.payload.kyc.personal) {
                navigation.navigate(ONBOARDING_PERSONAL_INFORMATION_SCREEN);
            } else if (!result.payload.kyc.business) {
                navigation.navigate(ONBOARDING_BUSINESS_INFORMATION_SCREEN);
            }
        }
    };

    useFocusEffect(
        useCallback(() => {
            getUpdateAux();
            if (Platform.OS !== 'web') {
                getUserLocation(dispatch, userId);
            }
            // APP VERSION STATUS
            if (Platform.OS !== 'web') {
                if (appVersionStatus === 'disabled') {
                    dispatch(logout());
                    dispatch(setMessageDisabledApp());
                }
                if (appVersionStatus === 'outdated') {
                    dispatch(setMessageOudatedApp());
                }
            }
        }, []),
    );
};

export default useGetUpdates;
