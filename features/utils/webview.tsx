import React from 'react';
import {View} from 'react-native';
import theme from '../../styles/theme';
import WebViewer from '../../components/webViewer/webViewer';
import Icon from '../../components/icon/icon';
import useAppNavigation from '../../hooks/useAppNavigation';
import AppPressable from '../../components/pressables/pressableElement';
import NavContainer from '../../components/navContainer/navContainer';
import Title, {TEXT_TYPE_TITLE} from '../../components/title/title';

export interface WebViewScreenType {
    sourcePage: string;
    sourceScreen: string;
    name: string;
    title: string;
    url: string;
}

interface WebviewProps {
    route: {
        params: WebViewScreenType;
    };
}

const Webview: React.FC<WebviewProps> = ({route}) => {
    const navigation = useAppNavigation();
    const {title, url, sourcePage} = route.params;

    return (
        <NavContainer currentTab='' backArrow>
            <View style={theme.styles.flexOneRow}>
                <View style={theme.styles.flexOne}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(sourcePage)}
                        eventName="tap_navigate_source_page"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={'faArrowLeft'} />
                        </View>
                    </AppPressable>
                </View>
                <View style={[theme.styles.flexTen, theme.styles.topBarStyle]}>
                    <Title titleType={TEXT_TYPE_TITLE} text={title} otherColor={theme.colors.COLOR_GRAY_DARK} />
                </View>
            </View>
            <WebViewer docSrc={url} eventName="show_webview" />
        </NavContainer>
    );
};

export default Webview;
