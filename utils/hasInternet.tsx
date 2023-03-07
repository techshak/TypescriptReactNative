import React, {useState, useEffect} from 'react';
import {View} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import theme from '../styles/theme';
import NewBox from '../components/box/newBox';

// TODO get a proper image
const applyImg = require('../assets/images/Doc-Lendigo.png');

export const HasInternet = () => {
    const [isInternetReachable, setIsConnected] = useState<boolean | null>(null);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            setIsConnected(state.isInternetReachable);
        });
        return () => {
            unsubscribe();
        };
    }, []);

    if (isInternetReachable) {
        return null;
    }
    return (
        <View style={theme.styles.noInternetStyle}>
            <NewBox
                srcImg={applyImg}
                action={() => {}}
                title="You currently have no Internet"
                textArea="Please make sure you have a stable internet connection to best use the App."
                display
                btn={false}
            />
        </View>
    );
};

export default HasInternet;
