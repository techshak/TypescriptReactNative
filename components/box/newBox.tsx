import React from 'react';
import {ImageSourcePropType, View, Image} from 'react-native';
import {Text} from 'react-native-paper';
import styles from './newBoxStyles';
import theme from '../../styles/theme';
import AppTouchable from '../pressables/touchableElement';

interface NewBoxProps {
    title: string;
    textArea: string;
    action: () => void;
    butonText?: string;
    srcImg?: ImageSourcePropType;
    eventName?: string;
    display: boolean;
    btn: boolean;
    bottomErrorMessage?: string;
}

const NewBox: React.FC<NewBoxProps> = ({
    title,
    textArea,
    action,
    srcImg,
    btn,
    butonText,
    eventName,
    display,
    bottomErrorMessage = '',
}: NewBoxProps) => {
    let button = null;
    let image = null;

    if (srcImg) {
        image = <Image source={srcImg} style={theme.styles.imageSize} />;
    }

    if (btn) {
        button = (
            <View style={[styles.content, styles.boxButton]}>
                <AppTouchable onPress={action} eventName={eventName || ''} style={styles.boxButton}>
                    <Text style={[theme.styles.buttonText, styles.text]}>{butonText}</Text>
                </AppTouchable>
            </View>
        );
    }

    return (
        <View style={[styles.boxContainer, display ? null : styles.noDisplay]}>
            <View>
                <Text style={styles.titleContent}>{title}</Text>
                <Text style={[styles.textContent]}>{textArea}</Text>
                <View style={[styles.content]}>{image}</View>
                {button}

                {bottomErrorMessage ? (
                    <View style={[theme.styles.itemCentered, styles.errorMessageText]}>
                        <Text style={[styles.errorMessageFont, {color: theme.colors.COLOR_CRITICAL}]}>
                            {bottomErrorMessage}
                        </Text>
                    </View>
                ) : (
                    <View />
                )}
            </View>
        </View>
    );
};

export default NewBox;
