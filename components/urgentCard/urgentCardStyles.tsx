import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginVertical: 15,
        padding: 10,
        borderRadius: 16,
        paddingHorizontal: 20,
        marginHorizontal: 25,
    },
    cardBackground: {
        backgroundColor: theme.colors.COLOR_BLUE,
    },
    informationCardBackground: {
        backgroundColor: theme.colors.COLOR_WHITE,
    },
    text: {
        fontFamily: FONT_FAMILY,
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.15,
        color: theme.colors.COLOR_WHITE,
    },
    subMessageText: {
        fontFamily: FONT_FAMILY,
        fontSize: 13,
        fontWeight: 'normal',
        letterSpacing: 0.25,
        color: theme.colors.COLOR_WHITE,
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
    buttonContainer: {
        flex: 1,
        flexDirection: 'row',
        height: 46,
        padding: 6,
        width: '70%',
        borderRadius: 2,
        backgroundColor: theme.colors.COLOR_PRIMARY,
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
        color: theme.colors.COLOR_WHITE,
    },
    urgentButtonText: {
        fontFamily: FONT_FAMILY,
        fontSize: 13,
        fontStyle: 'normal',
        lineHeight: 16,
        letterSpacing: 1.25,
        textAlign: 'center',
        color: theme.colors.COLOR_PRIMARY,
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
