import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    picker: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        height: 50,
        width: '90%',
        backgroundColor: theme.colors.COLOR_WHITE,
        marginLeft: 10,
        color: theme.colors.COLOR_BLACK,
        borderWidth: 0,
    },
    mobilePickerBottom: {
        bottom: 15,
    },
    containerBanks: {
        flexDirection: 'row',
        flex: 1,
    },
    bankLogo: {
        borderRadius: 0,
        backgroundColor: theme.colors.COLOR_WHITE,
    },
    leftPadding: {
        paddingLeft: 5,
    },
    info: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    exclamationCircle: {
        marginLeft: 15,
    },
    errorLabel: {
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        fontWeight: 'normal',
        fontStyle: 'normal',
        lineHeight: 24,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_CRITICAL,
        marginLeft: 10,
    },
    optionalLabel: {
        fontFamily: FONT_FAMILY,
        fontSize: 8,
        fontWeight: 'normal',
        fontStyle: 'normal',
        lineHeight: 14,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_UNDERLINE_GRAY,
        paddingLeft: 12,
        marginTop: 8,
        bottom: 5,
    },
    mobileOptionalLabel: {
        fontFamily: FONT_FAMILY,
        fontSize: 8,
        fontWeight: 'normal',
        fontStyle: 'normal',
        lineHeight: 14,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_UNDERLINE_GRAY,
        paddingLeft: 12,
        bottom: 15,
    },
    titleMarginLeft: {
        marginLeft: 11,
    },
    textInput: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'normal',
        fontStyle: 'normal',
        letterSpacing: 0.25,
        lineHeight: 24,
        color: theme.colors.COLOR_BLACK,
        backgroundColor: theme.colors.COLOR_WHITE,
    },
});

export default styles;
