import {StyleSheet} from 'react-native';
import {FONT_FAMILY} from '../../constants/constants';
import theme from '../../styles/theme';

const styles = StyleSheet.create({
    labelButton: {
        height: 40,
        padding: 10,
        borderWidth: 1,
        borderColor: theme.colors.COLOR_PRIMARY,
        borderRadius: 4,
        marginVertical: 5,
    },
    labelText: {
        fontFamily: FONT_FAMILY,
        fontSize: 13,
        letterSpacing: 1.25,
        color: theme.colors.COLOR_PRIMARY,
        paddingLeft: 10,
    },
});

export default styles;
