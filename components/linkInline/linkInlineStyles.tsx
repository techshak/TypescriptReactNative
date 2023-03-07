import {StyleSheet} from 'react-native';
import {FONT_FAMILY} from '../../constants/constants';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        paddingVertical: 8,
    },
    iconStyle: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        padding: 15,
        minWidth: 50,
    },
    iconMargin: {
        marginRight: 10,
        marginLeft: 5,
    },
    profileText: {
        flex: 4,
        alignItems: 'flex-start',
        alignSelf: 'center',
        paddingLeft: 15,
    },
    subProfileText: {
        flex: 4,
        paddingBottom: 15,
        alignSelf: 'baseline',
        paddingLeft: 25,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5E5E5',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    textStyle: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontWeight: 'normal',
        lineHeight: 24,
        letterSpacing: 0.15,
    },
});

export default styles;
