import {StyleSheet, Platform, Dimensions} from 'react-native';
import {BREAK_POINT_WIDTH} from '../../constants/constants';

const screenWidth = Dimensions.get('screen').width;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginVertical: 10,
        paddingVertical: 10,
    },
    columnDirection: {
        flexDirection: 'column',
    },
    cardBackground: {
        minHeight: 200,
        borderRadius: 2,
    },
    imageMargin: {
        marginRight: 15,
    },
    content: {
        flex: 1,
        paddingVertical: 5,
        paddingLeft: 5,
        paddingRight: 7,
    },
    buttonContainer: {
        flex: 1,
        height: 46,
        width: '80%',
        justifyContent: 'flex-end',
        alignContent: 'flex-end',
    },
    flexThreeStart: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
    },
    imageSize: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
    },
    iconHorizontalSpace: {
        marginHorizontal: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 4 : 0,
        width: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0 : 75,
        maxWidth: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0 : 75,
        minWidth: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0 : 75,
    },
    buttonMarginTop: {
        marginTop: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0 : '10%',
    },
    touchableSpace: {
        minHeight: '40%',
    },
});

export default styles;
