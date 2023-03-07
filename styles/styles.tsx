import {StyleSheet, Platform, Dimensions} from 'react-native';
import {FONT_FAMILY, BREAK_POINT_WIDTH} from '../constants/constants';
import colors from './colors';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

const styles = StyleSheet.create({
    buttonText: {
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        lineHeight: 15,
        letterSpacing: 0.5,
        textAlign: 'center',
        color: colors.COLOR_PRIMARY,
    },
    buttonWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10,
        paddingBottom: 10,
    },
    checkboxWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    tabWrapper: {
        flexDirection: 'row',
        marginVertical: 10,
    },
    tabActiveContentStyle: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: colors.COLOR_PRIMARY,
    },
    tabInactiveContentStyle: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: colors.COLOR_GRAY,
    },
    container: {
        padding: 10,
        paddingBottom: 30,
        backgroundColor: colors.COLOR_WHITE,
    },
    mainContainer: {
        flex: 1,
        paddingTop: Platform.OS === 'web' ? 10 : 0,
        paddingBottom: Platform.OS === 'web' ? 10 : 0,
        backgroundColor: colors.COLOR_GRAY_LIGHTER,
    },
    mainHomeContainer: {
        flex: 1,
        paddingTop: Platform.OS === 'web' ? 10 : 0,
        paddingBottom: Platform.OS === 'web' ? 10 : 0,
        backgroundColor: colors.COLOR_WHITE,
        flexDirection: 'column',
        flexGrow: 1,
        justifyContent: 'space-between',
    },
    radiusContainer: {
        backgroundColor: colors.COLOR_WHITE,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        elevation: 2,
        marginHorizontal: 1,
        borderWidth: 15,
        borderTopWidth: 30,
        borderColor: colors.COLOR_WHITE,
        display: 'flex',
        flexDirection: 'column',
        // minHeight: Platform.OS === 'web' ? '76vh' : '70%',
    },
    radiusHomeContainer: {
        backgroundColor: colors.COLOR_HOME_GRAY,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        flexDirection: 'column',
        paddingTop: 15,
    },
    ProfilePaddingHorizontal: {
        paddingHorizontal: 10,
    },
    mobileContainerMargin: {
        padding: 10,
    },
    description: {
        fontFamily: FONT_FAMILY,
        fontSize: 15,
        fontStyle: 'normal',
        lineHeight: 24,
        letterSpacing: 0.25,
        textAlign: 'center',
        textAlignVertical: 'center',
        color: colors.COLOR_BLACK,
        marginLeft: 5,
        marginTop: 2,
    },
    leading: {
        fontFamily: FONT_FAMILY,
        fontSize: 23,
        fontStyle: 'normal',
        letterSpacing: 0,
        textAlign: 'center',
        color: colors.COLOR_PRIMARY,
    },
    tip: {
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        fontStyle: 'normal',
        lineHeight: 16,
        letterSpacing: 0.4,
        color: colors.COLOR_BLACK_6,
        marginLeft: 15,
        marginTop: 3,
    },
    title: {
        fontFamily: FONT_FAMILY,
        fontSize: 19,
        fontStyle: 'normal',
        letterSpacing: 0.25,
        textAlign: 'center',
        color: colors.COLOR_BLACK,
    },
    boldTitle: {
        fontFamily: FONT_FAMILY,
        fontSize: 20,
        fontStyle: 'normal',
        letterSpacing: 0.25,
        textAlign: 'center',
        color: colors.COLOR_BLACK,
        fontWeight: 'bold',
    },
    imageStyle: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    topBarStyle: {
        flexDirection: 'row',
        marginVertical: 20,
        alignContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
    },
    imageSize: {
        width: 230,
        height: 170,
        resizeMode: 'cover',
    },
    fullWidthRow: {
        flexDirection: 'row',
        width: '100%',
    },
    webNavBarMenuStyle: {
        flexDirection: 'row',
        paddingHorizontal: '5%',
    },
    labelButtonBorder: {
        borderWidth: 1,
        borderColor: colors.COLOR_UNDERLINE_GRAY,
    },
    itemCentered: {
        alignItems: 'center',
    },
    authImagesSize: {
        height: 139,
        width: 182,
        resizeMode: 'cover',
    },
    flexOne: {
        flex: 1,
    },
    flexOneRow: {
        flex: 1,
        flexDirection: 'row',
    },
    flexTwo: {
        flex: 2,
    },
    flexThree: {
        flex: 3,
    },
    flexThreeColumn: {
        flex: 3,
        flexDirection: 'column',
    },
    flexSix: {
        flex: 6,
    },
    flexTen: {
        flex: 10,
    },
    verticalSpace: {
        marginVertical: 10,
    },
    horizontalSpace: {
        marginHorizontal: 10,
    },
    flexRow: {
        flexDirection: 'row',
    },
    inputMarginBottom: {
        marginBottom: 10,
    },
    biggerMarginBottom: {
        marginBottom: 20,
    },
    blankSpaceBottom: {
        marginBottom: '15%',
    },
    contentMarginTop: {
        marginTop: 30,
    },
    noDisplay: {
        display: 'none',
    },
    stickToBottom: {
        justifyContent: 'flex-end',
    },
    titleMarginLeft: {
        marginLeft: 0,
    },
    subInputMarginLeft: {
        marginLeft: 20,
    },
    otherTextStyle: {
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        fontStyle: 'normal',
        lineHeight: 15,
        letterSpacing: 0.25,
        textAlign: 'left',
        textAlignVertical: 'center',
        color: colors.COLOR_GRAY,
        marginLeft: 20,
        marginTop: 2,
        paddingTop: 4,
    },
    profileLeftArrow: {
        alignSelf: 'flex-start',
    },
    topBarArrow: {
        justifyContent: 'center',
        alignContent: 'flex-start',
    },
    noInternetStyle: {
        backgroundColor: colors.COLOR_WHITE,
        height: '100%',
        justifyContent: 'center',
    },
    fontStyle: {
        fontFamily: FONT_FAMILY,
    },
    monoLogoStyle: {
        resizeMode: 'contain',
        width: 20,
        height: 25,
        right: Platform.OS === 'web' ? 20 : 15,
        marginTop: 6,
    },
    okraLogoStyle: {
        resizeMode: 'contain',
        width: 20,
        height: 25,
        right: Platform.OS === 'web' ? '20%' : 20,
        marginTop: 6,
    },

    // new logos
    monoPaymentLogoStyle: {
        resizeMode: 'contain',
        width: 20,
        height: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 25 : 15,
        right: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? '10%' : '5%',
        marginBottom: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 15 : 10,
        backgroundColor:
            Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH
                ? colors.COLOR_BLUE_LIGHT
                : colors.COLOR_GRAY_LIGHT,
        borderRadius: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 200 : 400,
        paddingVertical: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 25 : 40,
        paddingHorizontal: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0 : 40,
    },
    okraPaymentLogoStyle: {
        resizeMode: 'contain',
        width: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 40 : 50,
        height: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 45 : 55,
        padding: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 0 : 20,
        right: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? '20%' : 10,
        marginTop: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 6 : 0,
    },
    modalStyle: {
        backgroundColor: colors.COLOR_WHITE,
        maxHeight: Dimensions.get('window').height / 3,
        minWidth: Dimensions.get('window').width / 2,
        maxWidth: Dimensions.get('window').width,
        top: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? '30%' : '10%',
        justifyContent: 'center',
        alignSelf: 'center',
        padding: 10,
        borderRadius: 10,
    },
    iconBox: {
        width: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 95 : '100%',
        alignContent: 'center',
        alignItems: 'center',
    },
    flexEnd: {
        alignSelf: 'flex-end',
    },
    appMessagesContainer: {
        flex: 1,
        backgroundColor: colors.COLOR_WHITE,
        // paddingTop: Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? '25%' : '30%',
        // minHeight: screenHeight,
    },
    bottomOfScreen: {
        top:
            Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH
                ? screenHeight - (screenHeight - 200)
                : screenHeight - (screenHeight - 150),
    },
    smallNoteText: {
        flex: 1,
        fontFamily: FONT_FAMILY,
        fontSize: 11,
        letterSpacing: 0.25,
        color: colors.COLOR_BLACK,
        textAlign: 'left',
    },
    iconTopMarginFix: {
        marginTop: 6,
        marginLeft: 5,
    },
    profileSelectedCategoryStyle: {
        backgroundColor: colors.COLOR_GRAY_LIGHTEST,
        borderRadius: 16,
    },
    loanSummaryBorderBox: {
        borderWidth: 2,
        borderColor: colors.COLOR_GRAY_LIGHTER,
        borderRadius: 8,
        padding: 10,
    },
    summaryLines: {
        borderBottomWidth: 2,
        borderBottomColor: colors.COLOR_GRAY_LIGHTER,
    },
});

export default styles;
