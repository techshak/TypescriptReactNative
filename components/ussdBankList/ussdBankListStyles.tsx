import {Dimensions, StyleSheet} from 'react-native';
import colors from '../../styles/colors';

const listSizeHeight = Dimensions.get('screen').height;
const styles = StyleSheet.create({
    smallFlex: {
        flex: 0.3,
    },
    smallTopMargin: {
        marginTop: 10,
    },
    listSize: {
        height: listSizeHeight / 2.65,
    },
    bankLogo: {
        borderRadius: 0,
        backgroundColor: colors.COLOR_WHITE,
    },
});

export default styles;
