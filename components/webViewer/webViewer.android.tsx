import React, {useState} from 'react';
import {View, Dimensions} from 'react-native';
import {WebView} from 'react-native-webview';
import Spinner from '../spinner/spinner';
import {WebViewerProps} from './webViewer';

const WebViewer: React.FC<WebViewerProps> = ({docSrc}) => {
    const screenWidth = Dimensions.get('window').width;
    const screenHeight = Dimensions.get('window').height;
    const [loading, setLoading] = useState(true);

    let src = docSrc;
    if (docSrc.split('.pdf').length === 2) {
        src = `http://docs.google.com/gview?embedded=true&url=${docSrc}`;
    }

    return (
        <View
            style={{
                width: screenWidth - 20,
                height: screenHeight - 250,
            }}
        >
            <WebView
                source={{uri: src}}
                startInLoadingState
                scalesPageToFit
                onLoadStart={() => setLoading(true)}
                onLoad={() => setLoading(false)}
            />
            {loading && <Spinner />}
        </View>
    );
};

export default WebViewer;
