import React from 'react';
import {View, Text, Linking} from 'react-native';
import theme from '../../styles/theme';
import styles from './webViewerStyles';
import AppTouchable from '../pressables/touchableElement';

export interface WebViewerProps {
    docSrc: string;
    eventName: string;
}

const WebViewer: React.FC<WebViewerProps> = ({docSrc, eventName}) => {
    return (
        <AppTouchable
            onPress={() => Linking.openURL(docSrc)}
            eventName={eventName}
            style={[
                styles.container,
                {
                    backgroundColor: theme.colors.COLOR_BLUE,
                    elevation: 4,
                },
                styles.primaryButton,
            ]}
        >
            <View style={[styles.content]}>
                <Text style={[theme.styles.buttonText, styles.primaryButtonText]}>SEE LOAN OFFER</Text>
            </View>
        </AppTouchable>
    );
};

export default WebViewer;
