import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginVertical: 10,
        padding: 20,
        borderRadius: 16,
        paddingHorizontal: 20,
        marginHorizontal: 25,
        minHeight: 136,
    },
    cardBackground: {
        backgroundColor: theme.colors.COLOR_WHITE,
    },
    text: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'normal',
        letterSpacing: 0.15,
        textAlignVertical: 'top',
        color: theme.colors.COLOR_BLACK,
    },
    subMessageText: {
        fontFamily: FONT_FAMILY,
        fontSize: 13,
        fontWeight: 'normal',
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        textAlign: 'left',
        paddingVertical: 10,
        marginBottom: 15,
    },
    size: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingVertical: 5,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    exclamationCircle: {
        marginHorizontal: 25,
        textAlign: 'right',
    },
    buttonContainer: {
        flex: 1,
        flexDirection: 'row',
        height: 46,
        padding: 6,
        width: '70%',
    },
    buttonBorder: {
        backgroundColor: theme.colors.COLOR_GRAY_LIGHT,
        borderWidth: 0.5,
        borderColor: theme.colors.COLOR_GREEN_DARK,
    },
    buttonContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    primaryButton: {
        flex: 1,
        justifyContent: 'flex-start',
    },
    primaryButtonText: {
        color: theme.colors.COLOR_GREEN_DARK,
    },
    warningButtonText: {
        fontFamily: FONT_FAMILY,
        fontSize: 13,
        fontStyle: 'normal',
        lineHeight: 16,
        letterSpacing: 1.25,
        textAlign: 'center',
        color: theme.colors.COLOR_GRAY_LIGHT,
        textTransform: 'uppercase',
    },
    flexTopFive: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginLeft: 10,
    },
    flexThreeStart: {
        flex: 3,
        justifyContent: 'flex-start',
    },
});

export default styles;
