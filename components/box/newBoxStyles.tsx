import {StyleSheet, Platform} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    boxContainer: {
        flexDirection: 'column',
        marginVertical: 20,
        paddingVertical: 10,
        width: '87%',
        alignSelf: 'center',
        borderRadius: 16,
        paddingHorizontal: 7,
        backgroundColor: theme.colors.COLOR_WHITE,
    },
    content: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
    },
    titleContent: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        color: theme.colors.COLOR_BLACK,
        fontWeight: 'bold',
        marginVertical: 10,
        marginHorizontal: 10,
        justifyContent: 'flex-start',
    },
    textContent: {
        color: theme.colors.COLOR_GRAY_DARK,
        justifyContent: 'flex-start',
        marginHorizontal: 10,
        marginBottom: 20,
    },
    boxButton: {
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 40,
        maxHeight: 45,
        width: '50%',
        marginHorizontal: 10,
        backgroundColor: theme.colors.COLOR_PRIMARY,
        borderRadius: 8,
    },
    noDisplay: {
        display: 'none',
    },
    errorMessageText: {
        bottom: 15,
        marginTop: 0,
        paddingTop: 0,
    },
    errorMessageFont: {
        fontFamily: FONT_FAMILY,
        fontSize: Platform.OS === 'web' ? 13 : 10,
        fontWeight: 'normal',
        letterSpacing: 0.25,
        marginTop: 6,
    },
    text: {
        color: theme.colors.COLOR_WHITE,
        fontSize: 14,
        fontWeight: 'bold',
    },
});

export default styles;
