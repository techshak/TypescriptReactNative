import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
    },
    checkboxContainer: {
        flexDirection: 'row',
        marginVertical: 10,
    },
    justifyCenter: {
        justifyContent: 'center',
    },
    info: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconMargin: {
        position: 'absolute',
        left: 0,
    },
    fullWidth: {
        width: '100%',
    },
    webVerticalFix: {
        paddingTop: 0,
        marginTop: 0,
    },
    errorLabel: {
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        fontWeight: 'normal',
        fontStyle: 'normal',
        lineHeight: 20,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        marginLeft: 10,
    },
    labelLine: {
        marginTop: 5,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.COLOR_UNDERLINE_GRAY,
        width: '100%',
    },
    description: {
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        fontStyle: 'normal',
        lineHeight: 25,
        letterSpacing: 0.25,
        textAlign: 'left',
        textAlignVertical: 'center',
        color: theme.colors.COLOR_BLACK,
        marginLeft: 40,
        marginTop: 2,
        paddingTop: 4,
    },
    subtitleMargin: {
        marginBottom: 10,
    },
    noDisplay: {
        display: 'none',
    },
    titleMarginLeft: {
        marginLeft: 5,
    },
});

export default styles;
