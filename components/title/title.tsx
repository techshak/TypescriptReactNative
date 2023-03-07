import React from 'react';
import {ColorValue, View} from 'react-native';
import {Text} from 'react-native-paper';
import styles from './titleStyles';

// Title
interface TitleProps {
    titleType: string;
    text: string | number;
    textAlignCenter?: boolean;
    otherColor?: string | ColorValue;
    subtitleExtraText?: string;
    bold?: boolean;
    biggerSubtitle?: boolean;
}

export const TEXT_TYPE_TITLE = 'title';
export const TEXT_TYPE_SUBTITLE = 'subtitle';

const Title: React.FC<TitleProps> = ({
    titleType,
    text,
    textAlignCenter = false,
    otherColor,
    bold = false,
    subtitleExtraText = undefined,
    biggerSubtitle = false,
}) => (
    <View>
        {titleType === TEXT_TYPE_TITLE && (
            <View>
                <Text
                    style={[
                        styles.titleText,
                        textAlignCenter ? styles.center : styles.noCenter,
                        {color: otherColor},
                        bold ? styles.bold : styles.noBold,
                    ]}
                >
                    {text}
                </Text>
            </View>
        )}
        {titleType === TEXT_TYPE_SUBTITLE && (
            <View>
                <Text
                    style={[
                        biggerSubtitle ? styles.biggerSubtitleText : styles.subtitleText,
                        {color: otherColor},
                        textAlignCenter ? styles.center : styles.noCenter,
                        bold ? styles.bold : styles.noBold,
                    ]}
                >
                    {text}
                </Text>
                {subtitleExtraText && (
                    <Text style={[styles.subtitleText, styles.subtitleExtraText, {color: otherColor}]}>
                        {subtitleExtraText}
                    </Text>
                )}
            </View>
        )}
    </View>
);

export default Title;
