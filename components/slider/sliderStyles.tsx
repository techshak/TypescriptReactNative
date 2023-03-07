import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    valueContainer: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        borderWidth: 2,
        borderColor: theme.colors.COLOR_GRAY_LIGHT,
        paddingVertical: 15,
    },
    valueText: {
        fontFamily: FONT_FAMILY,
        fontSize: 18,
        textAlign: 'center',
        color: theme.colors.COLOR_BLUE,
    },
    sliderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        marginTop: 20,
    },
    subtitleText: {
        color: theme.colors.COLOR_GRAY,
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    flexStartLeft: {
        justifyContent: 'flex-start',
        textAlign: 'left',
    },
    flexEndRight: {
        justifyContent: 'flex-end',
        textAlign: 'right',
    },
    info: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    errorLabel: {
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        fontWeight: 'normal',
        fontStyle: 'normal',
        lineHeight: 24,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_CRITICAL,
        marginLeft: 10,
    },
});

export default styles;
