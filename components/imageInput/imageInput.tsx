import React, {useEffect, useState} from 'react';
import {Platform, View, Text, Image} from 'react-native';
import {
    requestMediaLibraryPermissionsAsync,
    launchImageLibraryAsync,
    MediaTypeOptions,
    // launchCameraAsync,
} from 'expo-image-picker';
import styles from './imageInputStyles';
import theme from '../../styles/theme';
import Icon from '../icon/icon';
import {DEFAULT_ERROR_MESSAGE} from '../../constants/constants';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';
import AppTouchable from '../pressables/touchableElement';
import {CHECK_VECTOR, CLIP_VECTOR, UPLOAD_AVATAR} from '../icon/svgIcons';
import {themePaper} from '../input/input';
import {TextInput} from 'react-native-paper';

interface ImageInputProps {
    toUploadTitle: string;
    setImage: (arg: string) => void;
    image: string;
    error: string | null;
    typeAvatar?: boolean;
}

// const logoLendigo = require('../../assets/images/Lendigo-Logo.png');

const ImageInput: React.FC<ImageInputProps> = ({toUploadTitle, setImage, image, error = '', typeAvatar = false}) => {
    const [message, setMessage] = useState('');

    const showError = !!error;
    const hideErrorLabel = !!(error && typeof error === 'boolean');

    const pickImage = async () => {
        const result = await launchImageLibraryAsync({
            mediaTypes: MediaTypeOptions.All,
            base64: true,
        });

        if (!result.cancelled) {
            setImage(result.uri);
        } else {
            setMessage(DEFAULT_ERROR_MESSAGE);
        }
    };

    // const pickCamera = async () => {
    //     const result = await launchCameraAsync().catch();
    //     if (!result.cancelled) {
    //         setImage(result.uri);
    //         setMessage('File uploaded successfully.');
    //     }
    // };

    useEffect(() => {
        (async () => {
            if (Platform.OS !== 'web') {
                const {status} = await requestMediaLibraryPermissionsAsync();
                if (status !== 'granted') {
                    requestMediaLibraryPermissionsAsync();
                }
            }
        })();
    }, []);

    const src = {uri: image};

    if (typeAvatar) {
        return (
            <View style={theme.styles.biggerMarginBottom}>
                <View style={[theme.styles.itemCentered, theme.styles.flexOne]}>
                    <View style={theme.styles.inputMarginBottom}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle text={message} />
                        <Title titleType={TEXT_TYPE_SUBTITLE} bold text={toUploadTitle} />
                    </View>

                    <AppTouchable onPress={pickImage} eventName="tap_upload_picture">
                        {image === '' ? <Icon name={UPLOAD_AVATAR} size={80} /> : <Image style={styles.thumbnail} source={src} />}
                    </AppTouchable>
                    {showError && !hideErrorLabel && (
                        <View>
                            <View style={styles.info}>
                                <Icon name={'faExclamationCircle'} color={theme.colors.COLOR_CRITICAL} />
                                <Text style={styles.errorLabel}>{error}</Text>
                            </View>
                        </View>
                    )}
                </View>
            </View>
        );
    }
    return (
        <View style={theme.styles.biggerMarginBottom}>
            <View style={theme.styles.itemCentered}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text={message} otherColor={theme.colors.COLOR_PRIMARY} />
            </View>
            <AppTouchable onPress={pickImage} eventName="tap_upload_picture">
                <TextInput
                    mode="outlined"
                    error={showError}
                    style={styles.textInput}
                    theme={themePaper}
                    autoCapitalize="none"
                    editable={false}
                    render={(selected) => (
                        <View style={[theme.styles.flexOneRow, {paddingHorizontal: 5}]}>
                            <View style={styles.text}>
                                <Title
                                    titleType={TEXT_TYPE_SUBTITLE}
                                    text={toUploadTitle}
                                    otherColor={theme.colors.COLOR_GRAY}
                                />
                            </View>
                            <View style={!!!selected ? styles.selectedContainer : styles.iconContainer}>
                                <Icon name={!!!selected ? CHECK_VECTOR : CLIP_VECTOR} />
                            </View>
                        </View>
                    )}
                />
            </AppTouchable>
            {showError && !hideErrorLabel && (
                <View>
                    <View style={styles.info}>
                        <Icon name={'faExclamationCircle'} color={theme.colors.COLOR_CRITICAL} />
                        <Text style={styles.errorLabel}>{error}</Text>
                    </View>
                </View>
            )}
        </View>
    );
};

export default ImageInput;
