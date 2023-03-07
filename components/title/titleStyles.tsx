import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    subtitleText: {
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        paddingLeft: 1,
        lineHeight: 20,
        fontWeight: '400',
    },
    biggerSubtitleText: {
        fontFamily: FONT_FAMILY,
        fontSize: 16,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        paddingLeft: 1,
        lineHeight: 20,
        fontWeight: '600',
    },
    bold: {
        fontWeight: 'bold',
    },
    noBold: {
        fontWeight: 'normal',
    },
    center: {
        textAlign: 'center',
    },
    noCenter: {
        textAlign: 'auto',
    },
    titleText: {
        fontFamily: FONT_FAMILY,
        fontSize: 24,
        letterSpacing: 0.25,
        lineHeight: 36,
        color: theme.colors.COLOR_BLACK,
        marginVertical: 10,
    },
    graySubtitleText: {
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_GRAY_DARK,
        marginTop: 6,
        lineHeight: 20,
        fontWeight: '400',
    },
    subtitleExtraText: {
        textAlign: 'center',
    },
});

export default styles;
