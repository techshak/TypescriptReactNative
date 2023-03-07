import React, {useContext, useEffect, useState} from 'react';
import {Linking} from 'react-native';
import analytics from '@react-native-firebase/analytics';
import crashlytics from '@react-native-firebase/crashlytics';
import iid from '@react-native-firebase/iid';
import {Mixpanel} from 'mixpanel-react-native';
import {Adjust, AdjustAttribution, AdjustConfig, AdjustUri} from 'react-native-adjust';
import Config from 'react-native-config';
import reportError from '../crashlytics/crashlytics';
import {APP_VERSION} from '../../constants/constants';
import {adjustKeys, retrieveKey, storeKey} from '../utils';
import {autoLogin} from '../../features/auth/authSlice';
import {getDeepLinkData} from '../deepLink';
import {useAppDispatch, useAppSelector} from '../../store';

interface ContextType {
    firebaseAnalytics?: {
        logEvent: (event: string, uuid: {uuid: string}) => void;
        logScreenView: (params: {screen_name: string; screen_class: string}) => void;
        setUserId: (id: string) => void;
        setUserProperties: (params: {email: string}) => void;
    };
    firebaseCrashlytics?: {
        log: (event: string) => void;
        setUserId: (id: string) => void;
        setAttributes: (params: {email: string}) => void;
    };
    mixpanel?: Promise<Mixpanel>;
}

const AnalyticsContext = React.createContext<ContextType>({});

type Props = {
    children: React.ReactNode;
};

// Store adjust data
export const storeParams = (keyId: string, key: string, data: AdjustUri | AdjustAttribution) => {
    retrieveKey(keyId).then((params: {[key: string]: object[]}) => {
        const content = params;
        if (content === null) {
            storeKey(keyId, {[key]: [data]});
        } else {
            if (content[key]) {
                content[key].push(data);
            } else {
                content[key] = [data];
            }
            storeKey(keyId, content);
        }
    });
};

// Setup adjust
export const setupAdjust = async (mixpanel: Mixpanel) => {
    const adjustMode =
        Config.PRODUCTION === 'true' ? AdjustConfig.EnvironmentProduction : AdjustConfig.EnvironmentSandbox;
    const adjustConfig = new AdjustConfig(Config.ADJUST_KEY, adjustMode);
    adjustConfig.setSendInBackground(true);

    adjustConfig.setDeferredDeeplinkCallbackListener((deepLink) => {
        storeParams(adjustKeys.adjust, 'deferredDeepLinkURLContent', deepLink);
        mixpanel.registerSuperProperties({deferredDeepLinkURLContent: deepLink});
    });
    adjustConfig.setAttributionCallbackListener((attribution) => {
        storeParams(adjustKeys.adjust, 'attribution', attribution);
        // send adjust attributions to Mixpanel
        if (attribution.trackerToken) {
            mixpanel.registerSuperProperties({
                '[Adjust]TrackerToken': attribution.trackerToken,
            });
        }
        if (attribution.trackerName) {
            mixpanel.registerSuperProperties({
                '[Adjust]TrackerName': attribution.trackerName,
            });
        }
        if (attribution.network) {
            mixpanel.registerSuperProperties({
                '[Adjust]Network': attribution.network,
            });
        }
        if (attribution.campaign) {
            mixpanel.registerSuperProperties({
                '[Adjust]Campaign': attribution.campaign,
            });
        }
        if (attribution.adgroup) {
            mixpanel.registerSuperProperties({
                '[Adjust]Adgroup': attribution.adgroup,
            });
        }
        if (attribution.creative) {
            mixpanel.registerSuperProperties({
                '[Adjust]Creative': attribution.creative,
            });
        }
        if (attribution.clickLabel) {
            mixpanel.registerSuperProperties({
                '[Adjust]ClickLabel': attribution.clickLabel,
            });
        }
        if (attribution.adid) {
            mixpanel.registerSuperProperties({'[Adjust]Adid': attribution.adid});
        }
    });
    Adjust.create(adjustConfig);

    const fcmToken = iid();
    Adjust.setPushToken(String(fcmToken));
};

// Mixpanel Init
export const configMixpanel = async () => {
    const mixpanel = await Mixpanel.init(Config.MIXPANEL_TOKEN);

    // After mixpanel is ready, setup adjust
    setupAdjust(mixpanel);

    return mixpanel;
};

export const AnalyticsProvider = ({children}: Props) => {
    const analyticsObjects = {
        firebaseInstanceId: iid(),
        firebaseAnalytics: analytics(),
        firebaseCrashlytics: crashlytics(),
        mixpanel: configMixpanel(),
        dispatch: useAppDispatch(),
    };

    const [deepLinkUrl, setDeepLinkUrl] = useState('');

    // Got new deep link
    const deepLinkArrived = (deepLink: {url: string} | undefined | null) => {
        if (deepLink) {
            setDeepLinkUrl(deepLink.url);
        }
    };

    // Handle deep link
    // TODO check this typing with Dominik
    // eslint-disable-next-line
    const handleDeepLink = (deepLink: string | any) => {
        Adjust.appWillOpenUrl(deepLink);
        storeParams(adjustKeys.adjust, 'initialDeepLinkURLContent', deepLink);

        analyticsObjects.mixpanel.then((mixpanel: Mixpanel) => {
            mixpanel.registerSuperProperties({initialDeepLinkURLContent: deepLink});
        });

        // Perform auto login if token in params
        const deepLinkData = getDeepLinkData(deepLink);

        if (deepLinkData.token) {
            analyticsObjects.dispatch(
                autoLogin({
                    token: deepLinkData.token,
                    deepLinkData,
                }),
            );
        }

        setDeepLinkUrl('');
    };

    useEffect(() => {
        // Listener to save a deep link when app is open
        Linking.addEventListener('url', deepLinkArrived);
        // Save the deep link if it started the app
        Linking.getInitialURL()
            .then((url) => {
                if (url) {
                    setDeepLinkUrl(url);
                }
            })
            .catch((error) => {
                reportError(error);
            });

        // returned function will be called on component unmount (so in this case exit app)
        return () => {
            Linking.removeEventListener('url', deepLinkArrived);
            Adjust.componentWillUnmount();
        };
    }, []);

    useEffect(() => {
        if (deepLinkUrl) {
            handleDeepLink(deepLinkUrl);
        }
    }, [deepLinkUrl]);

    return <AnalyticsContext.Provider value={analyticsObjects}>{children}</AnalyticsContext.Provider>;
};

const platform = 'android';
const version = APP_VERSION;

export const logEventUtil = (name: string, email: string, id: string) => {
    const context = useContext(AnalyticsContext);
    if (email && id && name !== '') {
        try {
            const event = name.replace(/\W/g, '');
            context.firebaseAnalytics!.logEvent(event, {uuid: id});
            context.firebaseCrashlytics!.log(event);
            context.mixpanel!.then((mixpanel: Mixpanel) => {
                mixpanel.timeEvent(event);
                mixpanel.track(event, {
                    uuid: id,
                    distinct_id: id,
                    email,
                    platform,
                    version,
                });
            });
        } catch (error: unknown) {
            reportError(error);
        }
    }
};

// HERE I'm creating the hook, the hook returns three functions, can be more
export function createAnalyticsHook() {
    return function useAnalytics() {
        const ctx = useContext(AnalyticsContext);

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
                    ctx.firebaseAnalytics!.logEvent(event, {uuid: id});
                    ctx.firebaseCrashlytics!.log(event);
                    ctx.mixpanel!.then((mixpanel: Mixpanel) => {
                        mixpanel.timeEvent(event);
                        mixpanel.track(event, {
                            uuid: id,
                            distinct_id: id,
                            email,
                            platform,
                            version,
                        });
                    });
                    if (process.env.NODE_ENV !== 'production') {
                        console.log(event);
                    }
                } catch (error: unknown) {
                    reportError(error);
                }
            }
        };

        const logEventWithExtraProperties = (name: string, extraProperties: {}) => {
            if (email && id) {
                try {
                    const event = name.replace(/\W/g, '');
                    ctx.firebaseAnalytics!.logEvent(event, {uuid: id});
                    ctx.firebaseCrashlytics!.log(event);
                    ctx.mixpanel!.then((mixpanel: Mixpanel) => {
                        mixpanel.timeEvent(event);
                        mixpanel.track(event, {
                            uuid: id,
                            distinct_id: id,
                            email,
                            platform,
                            version,
                            ...extraProperties,
                        });
                    });
                    if (process.env.NODE_ENV !== 'production') {
                        console.log(event);
                    }
                } catch (error) {
                    reportError(error);
                }
            }
        };

        const trackScreenView = (name: string) => {
            if (email && id) {
                try {
                    const screen = name.replace(/\W/g, '');
                    ctx.firebaseAnalytics!.logScreenView({
                        screen_name: screen,
                        screen_class: screen,
                    });
                    ctx.firebaseCrashlytics!.log(screen);
                    ctx.mixpanel!.then((mixpanel: Mixpanel) => {
                        mixpanel.track(screen, {
                            uuid: id,
                            distinct_id: id,
                            email,
                            platform,
                            version,
                        });
                    });
                } catch (error) {
                    reportError(error);
                }
            }
        };

        const setUser = () => {
            if (email && id) {
                try {
                    ctx.firebaseCrashlytics!.setUserId(id);
                    ctx.firebaseCrashlytics!.setAttributes({
                        email,
                    });
                    ctx.firebaseAnalytics!.setUserId(id);
                    ctx.firebaseAnalytics!.setUserProperties({
                        email,
                    });
                    ctx.mixpanel!.then((mixpanel: Mixpanel) => {
                        mixpanel.identify(id);
                    });
                } catch (error) {
                    reportError(error);
                }
            }
        };
        return {logEvent, logEventWithExtraProperties, trackScreenView, setUser};
    };
}

export const useAnalytics = /* #__PURE__ */ createAnalyticsHook();

// get firebase user token id
export const getFirebaseUserTokenId = async () => {
    const fcmToken = await iid().getToken();
    return fcmToken;
};
