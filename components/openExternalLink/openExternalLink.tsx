import {Linking, Platform} from 'react-native';
import {WEBVIEW_SCREEN} from '../../constants/screenConstants';

interface OpenExternalLinkProps {
    url: string;
    webViewData: {
        sourcePage: string;
        sourceScreen: string;
        name: string;
        title: string;
    };
    navigation: {
        navigate: (
            screen: string,
            params: {
                sourcePage: string;
                sourceScreen: string;
                name: string;
                title: string;
                url: string;
            },
        ) => void;
    };
}

const openExternalLink = ({webViewData, url, navigation}: OpenExternalLinkProps) => {
    const {sourcePage, sourceScreen, name, title} = webViewData;
    if (Platform.OS === 'web') {
        Linking.openURL(url);
    } else {
        navigation.navigate(WEBVIEW_SCREEN, {
            sourcePage,
            sourceScreen,
            name,
            title,
            url,
        });
    }
};

export default openExternalLink;
