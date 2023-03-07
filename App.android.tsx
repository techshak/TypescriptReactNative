import React from 'react';
import {Provider} from 'react-redux';
import {configureFonts, DefaultTheme, Provider as PaperProvider} from 'react-native-paper';
import {PersistGate} from 'redux-persist/integration/react';
import codePush from 'react-native-code-push';
import {store, persistor} from './store';
import AppNavigator from './appNavigation/appNavigator';
import appStyles from './styles/theme';
import {FONT_CONFIG} from './constants/constants';
import {AnalyticsProvider} from './utils/analytics/analytics';
import {HasInternet} from './utils/hasInternet';

const codePushOptions = {
    checkFrequency: codePush.CheckFrequency.ON_APP_RESUME,
    installMode: codePush.InstallMode.IMMEDIATE,
};

const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: appStyles.colors.COLOR_PRIMARY,
        accent: appStyles.colors.COLOR_SECONDARY,
        placeholder: appStyles.colors.COLOR_BLACK_6,
        background: appStyles.colors.COLOR_WHITE,
    },
    fonts: configureFonts(FONT_CONFIG),
};

const App = () => (
    <Provider store={store}>
        <HasInternet />
        <PersistGate loading={null} persistor={persistor}>
            <AnalyticsProvider>
                <PaperProvider theme={theme}>
                    <AppNavigator />
                </PaperProvider>
            </AnalyticsProvider>
        </PersistGate>
    </Provider>
);

export default codePush(codePushOptions)(App);
