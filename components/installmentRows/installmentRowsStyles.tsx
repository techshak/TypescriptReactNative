import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 10,
        paddingVertical: 15,
        marginHorizontal: 1,
        marginVertical: 5,
        borderColor: theme.colors.COLOR_GRAY_LIGHT,
        borderWidth: 0.6,
        borderRadius: 5,
        elevation: 1,
    },
    textLeft: {
        fontFamily: FONT_FAMILY,
        textAlign: 'left',
        fontSize: 14,
    },
    criticalTextLeft: {
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        textAlign: 'left',
        color: theme.colors.COLOR_CRITICAL,
    },
    greenTextLeft: {
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        textAlign: 'left',
        color: theme.colors.COLOR_GREEN,
    },
    grayTextLeft: {
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        color: theme.colors.COLOR_GRAY,
        textAlign: 'left',
    },
    smallVerticalSpace: {
        marginVertical: 5,
    },
});

export default styles;
