import {StyleSheet} from 'react-native';
import {FONT_FAMILY} from '../../constants/constants';
import colors from '../../styles/colors';

const styles = StyleSheet.create({
    positionCenter: {
        justifyContent: 'center',
        paddingHorizontal: 10,
        flexDirection: 'row',
    },

    boldTitle: {
        fontFamily: FONT_FAMILY,
        fontSize: 23,
        fontStyle: 'normal',
        letterSpacing: 0.25,
        textAlign: 'center',
        color: colors.COLOR_BLACK,
        fontWeight: 'bold',
    },
});

export default styles;
