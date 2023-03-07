import {StyleSheet, Platform} from 'react-native';

const styles = StyleSheet.create({
    textInsideGraph: {
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
    },
    amountInsideGraph: {
        alignContent: 'center',
        alignItems: 'center',
    },
    graphLabelsPosition: {
        justifyContent: 'center',
        marginRight: 5,
        bottom: 4,
    },
    amountMargin: {
        marginLeft: 12,
    },
    amounts: {
        marginLeft: Platform.OS === 'web' ? 30 : 0,
    },
});

export default styles;
