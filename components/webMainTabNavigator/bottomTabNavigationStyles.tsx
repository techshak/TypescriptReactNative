import {Platform, StyleSheet} from 'react-native';
import {FONT_FAMILY} from '../../constants/constants';
import theme from '../../styles/theme';

const styles = StyleSheet.create({
    container: {
        width: Platform.OS === 'web' ? '70%' : '100%',
        minWidth: '100%',
        paddingHorizontal: 0,
        backgroundColor: 'transparent',
        position: 'absolute',
        // bottom: Platform.OS === 'web' ? 20 : 0,
        // marginHorizontal: Platform.OS === 'web' ? '15%' : 0,
    },
    activeTabText: {
        color: theme.colors.COLOR_PRIMARY,
        fontWeight: 'bold',
        lineHeight: 16,
        fontSize: 14,
        fontFamily: FONT_FAMILY,
    },
    horizontalDisplay: {
        paddingBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    inactiveTabText: {
        color: theme.colors.COLOR_GRAY,
        lineHeight: 16,
        fontSize: 14,
        fontFamily: FONT_FAMILY,
    },
    menu: {
        borderTopRightRadius: 8,
        borderTopLeftRadius: 8,
        paddingVertical: 10,
        height: 60,
        width: '100%',
        justifyContent: 'space-between',
        elevation: 0.5,
    },
    logoContainer: {
        flex: 1,
        width: '25%',
        paddingVertical: 10,
    },
});

export default styles;
