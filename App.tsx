import React from 'react';
import {Provider} from 'react-redux';
import {configureFonts, DefaultTheme, Provider as PaperProvider} from 'react-native-paper';
import {PersistGate} from 'redux-persist/integration/react';
import {Dimensions, Platform, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {store, persistor} from './store';
import AppNavigator from './appNavigation/appNavigator';
import appStyles from './styles/theme';
import {BREAK_POINT_WIDTH, FONT_CONFIG} from './constants/constants';
import {AnalyticsProvider} from './utils/analytics/analytics';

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

const App = () => {
    const {width} = Dimensions.get('window');
    let content = <AppNavigator />;
    if (Platform.OS === 'web' && width > BREAK_POINT_WIDTH) {
        content = (
            <View
                style={{
                    maxWidth: 775,
                    minWidth: 750,
                    justifyContent: 'center',
                    alignItems: 'stretch',
                    alignSelf: 'center',
                    backgroundColor: appStyles.colors.COLOR_GRAY_LIGHTER,
                }}
            >
                <AppNavigator />
            </View>
        );
    }

    return (
        <SafeAreaProvider>
            <Provider store={store}>
                <AnalyticsProvider>
                    <PersistGate persistor={persistor}>
                        <PaperProvider theme={theme}>
                            <SafeAreaView style={{flex: 1}} edges={['top', 'left', 'right', 'bottom']}>
                                {content}
                            </SafeAreaView>
                        </PaperProvider>
                    </PersistGate>
                </AnalyticsProvider>
            </Provider>
        </SafeAreaProvider>
    );
};

export default App;
