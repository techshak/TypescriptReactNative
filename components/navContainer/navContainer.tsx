import React, {ReactNode} from 'react';
import {ColorValue, Image, ImageSourcePropType, View} from 'react-native';
import {DEFAULT_ERROR_MESSAGE} from '../../constants/constants';
import {ErrorType} from '../../constants/typesConstants';
import theme from '../../styles/theme';
import {getError} from '../../utils/utils';
import Logo from '../logo/logo';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../title/title';
import useAppNavigation from '../../hooks/useAppNavigation';
import AppPressable from '../pressables/pressableElement';
import UserGreetingMessage from '../userGreetingMessage/userGreetingMessage';
import AppMessages from '../appMessage/appMessages';
import ContentContainer from './contentContainer';
import NavTabs from '../webMainTabNavigator/bottomTabNavigator';

interface NavContainerProp {
    isHomeContainer?: boolean;
    userGreeting?: boolean;
    userName?: string;
    currentTab?: string;
    children: ReactNode;
    errors?: ErrorType;
    message?: string;
    withLogo?: boolean;
    image?: ImageSourcePropType;
    centered?: boolean;
    titleText?: string;
    titleBold?: boolean;
    titleColor?: string | ColorValue;
    subTitleColor?: string | ColorValue;
    subTitleText?: string;
    otherComponents?: ReactNode;
    backArrow?: boolean;
}

const NavContainer: React.FC<NavContainerProp> = ({
    isHomeContainer = false,
    userGreeting = false,
    userName,
    currentTab,
    children,
    errors = null,
    message = '',
    withLogo = false,
    image = null,
    centered = false,
    titleText = '',
    titleBold = false,
    subTitleText = '',
    titleColor = theme.colors.COLOR_BLACK,
    subTitleColor = theme.colors.COLOR_BLACK,
    otherComponents = <View />,
    backArrow = false,
}) => {
    const navigation = useAppNavigation();

    return (
        <AppMessages isHomeContainer={isHomeContainer}>
            {backArrow && (
                <View style={theme.styles.flexRow}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.contentMarginTop, theme.styles.subInputMarginLeft]}
                        onPress={navigation.goBack}
                        eventName="tap_personalInformation_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            {/* <Icon name={} size={20}/> */}
                            <Image source={require('../../assets/images/left.png')} style={{width: 8, height: 12}} />
                        </View>
                    </AppPressable>
                </View>
            )}
            {userGreeting && <UserGreetingMessage name={userName ? userName : 'User'} profilePhoto={''} />}
            {withLogo && (
                <View
                    style={[
                        theme.styles.itemCentered,
                        theme.styles.verticalSpace,
                        image ? theme.styles.inputMarginBottom : theme.styles.blankSpaceBottom,
                    ]}
                >
                    <Logo fixedSize />
                </View>
            )}
            {!!image && (
                <View style={theme.styles.imageStyle}>
                    <Image source={image} style={theme.styles.authImagesSize} />
                </View>
            )}
            {(!!titleText || !!subTitleText) && (
                <View
                    style={[
                        theme.styles.biggerMarginBottom,
                        centered ? theme.styles.itemCentered : theme.styles.subInputMarginLeft,
                    ]}
                >
                    <Title titleType={TEXT_TYPE_TITLE} text={titleText} otherColor={titleColor} bold={titleBold} />
                    <View style={{paddingRight: '15%'}}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} text={subTitleText} otherColor={subTitleColor} />
                    </View>
                </View>
            )}
            {otherComponents}
            <View style={theme.styles.itemCentered}>
                {errors ? (
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text={`${DEFAULT_ERROR_MESSAGE} ${
                            getError('non_field_errors', errors) ? getError('non_field_errors', errors) : ''
                        }`}
                        otherColor={theme.colors.COLOR_CRITICAL}
                    />
                ) : null}
                {message !== '' ? (
                    <Title titleType={TEXT_TYPE_SUBTITLE} text={message} otherColor={theme.colors.COLOR_PRIMARY} />
                ) : null}
            </View>
            <ContentContainer isHomeContainer={isHomeContainer}>{children}</ContentContainer>
            {!!currentTab && (
                <View style={theme.styles.stickToBottom}>
                    <NavTabs currentTab={currentTab} />
                </View>
            )}
        </AppMessages>
    );
};

export default NavContainer;
