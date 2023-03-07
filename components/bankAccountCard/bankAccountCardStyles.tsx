import {StyleSheet, Platform, Dimensions} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY, BREAK_POINT_WIDTH} from '../../constants/constants';

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        marginHorizontal: 20,
        marginVertical: 10,
        padding: 20,
    },
    cardBackground: {
        backgroundColor: theme.colors.COLOR_WHITE,
        borderRadius: 2,
        marginVertical: 10,
    },
    cardDeleteBackground: {
        backgroundColor: theme.colors.COLOR_GRAY_LIGHT,
        paddingHorizontal: Platform.OS === 'web' ? 5 : 7.5,
        alignContent: 'center',
        alignItems: 'center',
    },
    cardChangeBackground: {
        backgroundColor: theme.colors.COLOR_GRAY_LIGHT,
        borderRadius: 6,
        margin: 10,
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
    imageContainer: {
        flex: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0.9 : 1.4,
        paddingTop: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? '4%' : '6%',
        paddingLeft: 5,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-start',
    },
    deleteCardContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        padding: 10,
        top: Platform.OS === 'web' ? 30 : 0,
    },
    changeCardContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        padding: 10,
        top: Platform.OS === 'web' ? 15 : 11,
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
        paddingLeft: Platform.OS === 'web' ? 15 : 5,
    },
});

export default styles;
