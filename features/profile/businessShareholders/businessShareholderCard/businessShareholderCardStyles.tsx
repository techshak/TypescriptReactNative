import {StyleSheet, Platform} from 'react-native';
import theme from '../../../../styles/theme';
import {FONT_FAMILY} from '../../../../constants/constants';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        marginVertical: 10,
        padding: 20,
    },
    cardBackground: {
        backgroundColor: theme.colors.COLOR_WHITE,
        borderRadius: 2,
    },
    cardDeleteBackground: {
        backgroundColor: theme.colors.COLOR_GRAY_LIGHT,
        alignContent: 'center',
        alignItems: 'center',
    },
    Text: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: theme.colors.COLOR_GRAY,
        textAlign: 'left',
    },
    accountNumberText: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: theme.colors.COLOR_GRAY_DARK,
        textAlign: 'left',
        marginVertical: 4,
    },
    primaryExtraText: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        textAlign: 'left',
        paddingTop: 10,
    },
    extraText: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        textAlign: 'left',
        paddingTop: 10,
    },
    size: {
        flex: 1,
        borderWidth: 2,
        borderRadius: 4,
        borderColor: theme.colors.COLOR_GRAY_LIGHT,
    },
    deleteCardContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        padding: 10,
        top: Platform.OS === 'web' ? 30 : 0,
    },
    messageContainer: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    iconStyle: {
        textAlign: 'right',
        marginHorizontal: 25,
    },
    messageContainerSpacing: {
        flex: 1,
        alignContent: 'flex-start',
        justifyContent: 'space-between',
        paddingLeft: 15,
    },
});

export default styles;
