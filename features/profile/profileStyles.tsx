import {StyleSheet, Platform} from 'react-native';

const styles = StyleSheet.create({
    menuMargin: {
        marginVertical: 25,
    },
    subMenuPadding: {
        width: '100%',
        paddingLeft: 25,
    },
    additionalMarginTop: {
        paddingTop: Platform.OS === 'web' ? 35 : 45,
    },
    marginVerticalEspecial: {
        marginTop: 10,
        marginBottom: Platform.OS === 'web' ? 0 : 10,
    },
});

export default styles;
