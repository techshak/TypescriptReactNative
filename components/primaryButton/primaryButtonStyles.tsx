import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 50,
        maxHeight: 55,
        marginHorizontal: 1,
        bottom: 0,
        borderRadius: 8,
        marginTop: 10,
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
