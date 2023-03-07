import {StyleSheet, Platform, Dimensions} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY, BREAK_POINT_WIDTH} from '../../constants/constants';

const screenWidth = Dimensions.get('screen').width;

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
        borderRadius: 6,
        borderWidth: 0.6,
        borderStyle: 'dashed',
        borderColor: theme.colors.COLOR_GRAY,
    },
    text: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'bold',
        letterSpacing: 0.15,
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
        flex: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0.5 : 1.5,
        paddingTop: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 15 : 10,
        paddingLeft: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 15 : 25,
        paddingRight: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0 : 15,
        height: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? '80%' : '95%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-start',
    },
    messageContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 30,
        paddingHorizontal: 15,
    },
    connectButtonContainer: {
        flex: 1,
        paddingHorizontal: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 10 : 0,
        // top: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 10 : 11,
    },
    iconStyle: {
        textAlign: 'right',
        marginHorizontal: 25,
    },
    messageContainerSpacing: {
        flex: 1,
        justifyContent: 'space-between',
    },
    poweredMessage: {
        marginTop: 10,
    },
    primaryExtraText: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 13,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_WHITE,
        fontWeight: 'bold',
    },
    cardConnectBackground: {
        backgroundColor: theme.colors.COLOR_PRIMARY,
        borderRadius: 6,
        margin: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 15 : 10,
        marginVertical: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0 : 40,
        paddingHorizontal: 30,
        paddingVertical: 13,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        textAlignVertical: 'center',
    },
});

export default styles;
