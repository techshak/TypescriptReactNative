import {StyleSheet} from 'react-native';
import {FONT_FAMILY} from '../../constants/constants';
import theme from '../../styles/theme';

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 4,
        justifyContent: 'space-around',
    },
    imageContainer: {
        flex: 2,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    thumbnail: {
        width: 80,
        height: 80,
    },
    controlsContainer: {
        flex: 5,
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingLeft: 10,
    },
    labelButtonBox: {
        marginLeft: 10,
        borderWidth: 0.8,
        borderColor: theme.colors.COLOR_UNDERLINE_GRAY,
    },
    textLeftPadding: {
        paddingLeft: 10,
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
        letterSpacing: 0.15,
        color: theme.colors.COLOR_CRITICAL,
        marginLeft: 10,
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
    text: {
        flex: 7,
        justifyContent: 'center',
        paddingLeft: 8,
    },
    iconContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        height: 48,
        minWidth: 25,
        top: 3,
        backgroundColor: theme.colors.COLOR_BLUE,
    },
    selectedContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        padding: 7,
        marginVertical: 5,
        maxHeight: 40,
        backgroundColor: theme.colors.COLOR_PRIMARY,
    },
});

export default styles;
