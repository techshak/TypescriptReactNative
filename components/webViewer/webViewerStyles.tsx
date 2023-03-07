import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 36,
        padding: 20,
        margin: 20,
        shadowColor: theme.colors.COLOR_BLACK,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        marginHorizontal: 1,
        bottom: 0,
        borderRadius: 2,
    },
    primaryButton: {
        flex: 1,
    },
    primaryButtonText: {
        color: theme.colors.COLOR_WHITE,
    },
    content: {
        flex: 1,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
});

export default styles;
