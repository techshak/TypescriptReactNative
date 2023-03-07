import {Platform, StyleSheet} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    info: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    container: {
        flex: 1,
        marginBottom: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textInput: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'normal',
        fontStyle: 'normal',
        letterSpacing: 0.25,
        lineHeight: 24,
        color: theme.colors.COLOR_GRAY_DARK,
        backgroundColor: theme.colors.COLOR_WHITE,
    },
    textBoxInput: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'normal',
        fontStyle: 'normal',
        letterSpacing: 0.25,
        color: theme.colors.COLOR_GRAY_DARK,
        backgroundColor: theme.colors.COLOR_WHITE,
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
    errorBackground: {
        backgroundColor: 'rgba(176, 0, 32, 0.05)',
        marginTop: 5,
        paddingVertical: 10,
    },
    errorDescription: {
        marginLeft: 15,
        marginTop: 5,
        fontSize: 11,
        fontFamily: FONT_FAMILY,
    },
    error: {
        color: theme.colors.COLOR_CRITICAL,
    },
    rightIconButton: {
        position: 'absolute',
        right: 0,
        top: 6,
        zIndex: 1,
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    titleMarginLeft: {
        marginLeft: 11,
    },
    // password input
    iconMargin: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Platform.OS === 'web' ? 5 : 20,
        marginBottom: Platform.OS === 'web' ? 0 : 10,
    },
    iconPosition: {
        position: 'absolute',
        right: 0,
        top: 15,
        bottom: 0,
    },
    // money input
    moneyTextInput: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'normal',
        fontStyle: 'normal',
        lineHeight: 20,
        paddingLeft: 12,
        paddingBottom: 15,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_GRAY_DARK,
        backgroundColor: theme.colors.COLOR_WHITE,
        borderBottomWidth: 1,
        width: '100%',
    },
    labelContainer: {
        marginBottom: Platform.OS === 'web' ? 15 : 0,
        paddingLeft: 12,
    },
    inputOnFocus: {
        borderBottomColor: theme.colors.COLOR_PRIMARY,
        borderBottomWidth: 2,
    },
    inputNotFocus: {
        borderBottomColor: theme.colors.COLOR_UNDERLINE_GRAY,
    },
    content: {
        marginVertical: Platform.OS === 'web' ? 20 : 15,
        width: '100%',
    },
    // date
    dateInputContainer: {
        flex: 1,
        width: '95%',
        marginLeft: 2,
        paddingTop: 10,
    },
    dateInputlabelContainer: {
        marginBottom: 15,
        paddingLeft: 12,
        flexDirection: 'row',
    },
    dateInputtextInput: {
        fontFamily: FONT_FAMILY,
        flex: 0.7,
        fontSize: 15,
        paddingLeft: 10,
        paddingBottom: 5,
        fontWeight: 'normal',
        fontStyle: 'normal',
        lineHeight: 24,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_GRAY_DARK,
        backgroundColor: theme.colors.COLOR_WHITE,
    },
    dateInputOnFocus: {
        borderBottomColor: theme.colors.COLOR_PRIMARY,
        borderBottomWidth: 2,
    },
    dateInputNotFocus: {
        borderBottomColor: theme.colors.COLOR_UNDERLINE_GRAY,
    },
    prefix: {
        paddingHorizontal: 10,
        fontWeight: 'bold',
        color: theme.colors.COLOR_GRAY_DARK,
    },
    phoneNumberInput: {
        marginLeft: 15,
        marginTop: 15,
        width: '95%',
        borderWidth: 0,
    },
    inputSmallMarginBottom: {
        marginBottom: 5,
    },
});

export default styles;
