import {StyleSheet, Platform} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        marginHorizontal: 20,
        marginVertical: 10,
        padding: 20,
    },
    cardBackground: {
        backgroundColor: theme.colors.COLOR_GRAY_LIGHT,
        borderRadius: 2,
    },
    text: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'normal',
        letterSpacing: 0.15,
        textAlignVertical: 'top',
        marginBottom: 5,
        color: theme.colors.COLOR_BLACK,
    },
    subMessageText: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: theme.colors.COLOR_GRAY_DARK,
        textAlign: 'left',
    },
    extraMessageText: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        textAlign: 'center',
        paddingVertical: 5,
        paddingRight: 2,
    },
    size: {
        flex: 1,
    },
    imageContainer: {
        flex: Platform.OS === 'web' ? 0.3 : 0.4,
        paddingTop: 20,
        paddingLeft: Platform.OS === 'web' ? 10 : 15,
        height: '80%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-start',
    },
    messageContainer: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: 20,
        paddingRight: 30,
    },
    iconStyle: {
        textAlign: 'right',
        marginHorizontal: 25,
    },
    messageContainerSpacing: {
        flex: 1,
        alignContent: 'flex-start',
        justifyContent: 'space-between',
    },
    poweredMessage: {
        marginTop: 10,
    },
});

export default styles;
