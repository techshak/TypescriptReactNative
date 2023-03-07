import React, {useEffect, useState} from 'react';
import {Platform, View} from 'react-native';
import {HOME_SCREEN} from '../../constants/screenConstants';
import {cleanDeepLink, validateToken} from '../auth/authSlice';
import {getSystemData, getUserLocation, requestLocationPermissions} from '../../utils/systemData';
import {populateDeepLinkParams} from '../../utils/deepLink';
import {getNavigationViewFromLink} from '../../appNavigation/linking';
import {IDLE_STATUS} from '../../constants/typesConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import Spinner from '../../components/spinner/spinner';
import HomeLoan from './homeLoan';
import {useAppDispatch, useAppSelector} from '../../store';
import HomeApplication from './homeApplication';
import HomeWarningCards from '../../components/homeWarningCards/homeWarningCards';
import NavContainer from '../../components/navContainer/navContainer';
import useGetUpdates from '../../hooks/useGetUpdates';

const Home: React.FC = () => {
    useGetUpdates();
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();
    const [userTokenStatus, setUserTokenStatus] = useState(IDLE_STATUS);

    const {
        userId,
        ongoingLoanApplication,
        activeLoan,
        triggerSendSystemInfo,
        deepLinkData,
        userData,
        tokenStatus,
        npsSurvey,
        warnings,
    } = useAppSelector((state) => {
        return {
            userId: state.auth.id,
            ongoingLoanApplication: state.home.ongoing_application,
            activeLoan: state.home.active_loan,
            triggerSendSystemInfo: state.auth.loginOrRegister,
            userData: state.home.user_data,
            deepLinkData: state.auth.deepLinkData,
            tokenStatus: state.auth.token_status,
            npsSurvey: state.home.nps_survey,
            warnings: state.home.warnings,
        };
    });

    const validateUserToken = async () => {
        await dispatch(validateToken());
    };

    useEffect(() => {
        setUserTokenStatus(IDLE_STATUS);
    }, []);

    // HANDLE DEEP LINK
    useEffect(() => {
        if (deepLinkData && deepLinkData.screen) {
            validateUserToken();
        }
    }, [deepLinkData]);

    // User token status redux
    useEffect(() => {
        setUserTokenStatus(tokenStatus);
    }, [tokenStatus]);

    // User token status component
    useEffect(() => {
        if (userTokenStatus === 'valid') {
            // DeepLink
            if (deepLinkData && deepLinkData.screen) {
                const destinyView = getNavigationViewFromLink(deepLinkData.screen);
                if (destinyView) {
                    // Populate view reducer with params
                    populateDeepLinkParams(deepLinkData, dispatch);
                    setTimeout(() => {
                        navigation.navigate(destinyView);
                    }, 0);
                }
                // DeepLink used
                dispatch(cleanDeepLink());
            }
        }

        if (userTokenStatus === 'invalid') {
            // Invalidate DeepLink
            dispatch(cleanDeepLink());
        }
    }, [userTokenStatus]);

    // SEND SYSTEM INFO
    useEffect(() => {
        if (Platform.OS !== 'web') {
            requestLocationPermissions();
            getSystemData(dispatch);
            getUserLocation(dispatch, userId);
        }
    }, [triggerSendSystemInfo]);

    let content = <Spinner />;
    if (ongoingLoanApplication && activeLoan) {
        content = (
            <HomeLoan
                ongoingLoanApplication={ongoingLoanApplication}
                activeLoan={activeLoan}
                submittedRating={!!userData.user_submitted_rating}
                npsSurvey={npsSurvey}
            />
        );
    } else if (!ongoingLoanApplication) {
        content = <HomeApplication />;
    } else {
        content = <View />;
    }
    return (
        <NavContainer
            isHomeContainer
            userGreeting
            userName={userData.personal_information?.first_name}
            currentTab={HOME_SCREEN}
        >
            <HomeWarningCards warnings={warnings}>{content}</HomeWarningCards>
        </NavContainer>
    );
};

export default Home;
