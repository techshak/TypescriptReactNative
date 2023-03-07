import {StyleSheet} from 'react-native';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    labelButton: {
        height: 30,
        padding: 0,
        top: 10,
    },
    bold: {
        fontWeight: '600',
    },
    underline: {
        textDecorationLine: 'underline',
    },
    labelText: {
        fontFamily: FONT_FAMILY,
        fontSize: 13,
        lineHeight: 14,
        letterSpacing: 1.25,
    },
});

export default styles;
