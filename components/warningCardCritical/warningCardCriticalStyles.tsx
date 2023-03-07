import {StyleSheet, Platform} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        marginVertical: 10,
        paddingVertical: 10,
        borderRadius: 2,
    },
    red: {backgroundColor: theme.colors.COLOR_RED_VERY_LIGHT},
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
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        textAlign: 'left',
        paddingBottom: 20,
        marginBottom: Platform.OS === 'web' ? 20 : 10,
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
        textAlign: 'right',
    },
    imageContainer: {
        flex: Platform.OS === 'web' ? 0.3 : 0.5,
        paddingTop: 20,
        paddingHorizontal: Platform.OS === 'web' ? 10 : 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-start',
    },
    flexOneTopPadding: {
        flex: 1,
        paddingTop: 10,
    },
    flexOneStart: {
        flex: 1,
        alignContent: 'flex-start',
    },
    flexTwoSpaceBetween: {
        flex: 2,
        alignContent: 'space-between',
    },
    messageContainer: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: 10,
        paddingRight: 25,
    },
    messageContainerSpacing: {
        flex: 1,
        alignContent: 'flex-start',
        justifyContent: 'space-between',
    },
});

export default styles;
