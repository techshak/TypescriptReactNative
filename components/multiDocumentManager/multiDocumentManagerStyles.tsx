import {StyleSheet} from 'react-native';
import {FONT_FAMILY} from '../../constants/constants';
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
    selectImage: {
        marginVertical: 20,
        flexDirection: 'row',
    },
    info: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    errorLabel: {
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        fontWeight: 'normal',
        fontStyle: 'normal',
        lineHeight: 24,
        letterSpacing: 0.25,
        color: theme.colors.COLOR_BLACK,
        marginLeft: 10,
    },
});

export default styles;
