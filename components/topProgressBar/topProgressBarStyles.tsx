import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    rectangleShapeView: {
        marginVertical: 10,
        marginHorizontal: 5,
        width: 60,
        height: 5,
    },
    topBarBackgroundColor: {
        backgroundColor: theme.colors.COLOR_WHITE,
    },
});

export default styles;
