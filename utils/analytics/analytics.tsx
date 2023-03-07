import React, {useEffect} from 'react';
import {Linking} from 'react-native';
import {MIXPANEL_TOKEN} from '../../../web/config';
import {APP_VERSION} from '../../constants/constants';
import {autoLogin} from '../../features/auth/authSlice';
import {useAppDispatch, useAppSelector} from '../../store';
import reportError from '../crashlytics/crashlytics';
import {getDeepLinkData} from '../deepLink';

const mixpanel = require('mixpanel-browser');

interface ContextType {}

const AnalyticsContext = React.createContext<ContextType>({});

if (process.env.NODE_ENV !== 'production') {
    AnalyticsContext.displayName = 'AnalyticsContext';
}

type Props = {
    children: React.ReactNode;
};

export const AnalyticsProvider = ({children}: Props) => {
    // configure all the necessary analytics tools here (firebase, etc)
    mixpanel.init(MIXPANEL_TOKEN);

    // store in this object all the necessary objects that we will interact down in the tree
    const analyticsObjects = {
        firebase: null,
        dispatch: useAppDispatch(),
    };

    const getDeepLinkDataAux = async () => {
        // Save the deep link if app was opened by a deepLink
        const url = await Linking.getInitialURL();
        try {
            if (url) {
                // Perform auto login if lendigo_link and token in params
                const deepLinkData = getDeepLinkData(url);
                if (deepLinkData.token && deepLinkData.lendigo_link) {
                    analyticsObjects.dispatch(
                        autoLogin({
                            token: deepLinkData.token,
                            deepLinkData,
                        }),
                    );
                }
            }
        } catch (error) {
            reportError(error);
        }
    };

    useEffect(() => {
        getDeepLinkDataAux();
    }, []);

    return <AnalyticsContext.Provider value={analyticsObjects}>{children}</AnalyticsContext.Provider>;
};

const platform = 'web';
const version = `web_${APP_VERSION}`;

export const logEventUtil = (name: string, email: string, id: string) => {
    if (email && id && name !== '') {
        try {
            const event = name.replace(/\W/g, '');
            mixpanel.track(event, {
                uuid: id,
                distinct_id: id,
                email,
                platform,
                version,
            });
        } catch (error) {
            // so yeah... where to send the error?
        }
    }
};

// HERE I'm creating the hook, the hook returns three functions, can be more
export function createAnalyticsHook() {
    return function useAnalytics() {
        const {email, id} = useAppSelector((state) => {
            return {
                email: state.auth.email,
                id: state.auth.id,
            };
        });

        const logEvent = (name: string) => {
            if (email && id && name !== '') {
                try {
                    const event = name.replace(/\W/g, '');
                    const properties = {
                        uuid: id,
                        distinct_id: id,
                        email,
                        platform,
                        version,
                    };
                    if (process.env.NODE_ENV === 'production') {
                        mixpanel.track(event, [properties]);
                    } else {
                        console.log(event);
                    }
                } catch (error) {
                    // so yeah... where to send the error?
                }
            }
        };

        const logEventWithExtraProperties = (name: string, extraProperties: {}) => {
            if (email && id) {
                try {
                    const event = name.replace(/\W/g, '');
                    const eventProperties = {
                        uuid: id,
                        distinct_id: id,
                        email,
                        platform,
                        version,
                        ...extraProperties,
                    };
                    if (process.env.NODE_ENV === 'production') {
                        mixpanel.track(event, eventProperties);
                    } else {
                        console.log(event);
                    }
                } catch (error) {
                    // so yeah... where to send the error?
                }
            }
        };

        const trackScreenView = (name: string) => {
            if (email && id) {
                try {
                    const screen = name.replace(/\W/g, '');
                    mixpanel.track(screen, {
                        uuid: id,
                        distinct_id: id,
                        email,
                        platform,
                        version,
                    });
                } catch (error) {
                    // so yeah... where to send the error?
                }
            }
        };
        const setUser = () => {
            if (id) {
                mixpanel.identify(id);
            }
        };
        return {logEvent, logEventWithExtraProperties, trackScreenView, setUser};
    };
}

export const useAnalytics = /* #__PURE__ */ createAnalyticsHook();

// get firebase user token id
export const getFirebaseUserTokenId = async () => {
    return '';
};
