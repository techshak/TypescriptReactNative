import {StyleSheet} from 'react-native';
import theme from '../../styles/theme';

const styles = StyleSheet.create({
    container: {
        marginVertical: 15,
        flexDirection: 'row',
    },
    containerFather: {
        marginVertical: 10,
        flexDirection: 'row',
        padding: 4,
        justifyContent: 'space-around',
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    avatarStyle: {
        borderRadius: 0,
        backgroundColor: theme.colors.COLOR_GRAY_LIGHT,
    },
    fileNameStyle: {
        borderBottomWidth: 1,
        borderColor: theme.colors.COLOR_UNDERLINE_GRAY,
        flexDirection: 'row',
        paddingBottom: 20,
        flex: 5,
    },
    fileName: {
        alignContent: 'center',
        justifyContent: 'center',
        flex: 2,
        paddingTop: 15,
        paddingRight: 15,
    },
    iconStyle: {
        justifyContent: 'center',
        paddingTop: 15,
        marginRight: 10,
    },
    twentyVertMargin: {
        marginVertical: 20,
    },
});

export default styles;
