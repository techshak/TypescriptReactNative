import React, {useState} from 'react';
import {View} from 'react-native';
import LinkInline from '../../components/linkInline/linkInline';
import styles from './profileStyles';
import {logout} from '../auth/authSlice';
import {APP_VERSION} from '../../constants/constants';
import {
    BUSINESS_ADDRESS_SCREEN,
    BUSINESS_INFORMATION_SCREEN,
    BUSINESS_ORGANIZATION_SCREEN,
    BUSINESS_SHAREHOLDERS_SCREEN,
    CHANGE_PASSWORD_SCREEN,
    FINANCIAL_BANK_INFORMATION_SCREEN,
    PERSONAL_ADDRESS_SCREEN,
    PERSONAL_CONTACTS_SCREEN,
    PERSONAL_IDENTIFICATION_SCREEN,
    PERSONAL_INFORMATION_SCREEN,
    PROFILE_MENU_SCREEN,
    PROFILE_SCREEN,
} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import openExternalLink from '../../components/openExternalLink/openExternalLink';
import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../store';
import {SOLE_PROPRIETORSHIP} from '../../utils/choices';
import Title, {TEXT_TYPE_SUBTITLE} from '../../components/title/title';
import theme from '../../styles/theme';
import {
    ABOUT_US_ICON,
    BUSINESS_ICON,
    CHANGE_PASSWORD_ICON,
    FAQS_ICON,
    FINANCIAL_ICON,
    LOGOUT_ICON,
    PRIVACY_ICON,
    PROFILE_DETAILS_ICON,
    RIGHT_VECTOR_ICON,
    TERMS_ICON,
} from '../../components/icon/svgIcons';
const ProfileMenu: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const hasShareholders = useAppSelector((state) =>
        state.home.business_data.business_organization
            ? state.home.business_data.business_organization.business_type !== SOLE_PROPRIETORSHIP
            : false,
    );

    const [personalToggle, setPersonalToggle] = useState(false);
    const [businessToggle, setBusinessToggle] = useState(false);
    const [financialToggle, setFinancialToggle] = useState(false);

    return (
        <NavContainer currentTab={PROFILE_SCREEN}>
            <View>
                <View>
                    <View>
                        <View style={[theme.styles.iconTopMarginFix, theme.styles.inputMarginBottom]}>
                            <Title
                                titleType={TEXT_TYPE_SUBTITLE}
                                text="PROFILE"
                                otherColor={theme.colors.COLOR_GRAY_DARK}
                            />
                        </View>
                        <View style={personalToggle ? theme.styles.profileSelectedCategoryStyle : theme.styles.flexOne}>
                            <LinkInline
                                id="1"
                                iconName={PROFILE_DETAILS_ICON}
                                title="Personal Details"
                                onPress={() => {
                                    setPersonalToggle(!personalToggle);
                                    setBusinessToggle(false);
                                    setFinancialToggle(false);
                                }}
                                rightIcon
                                pressable
                                eventName="tap_toggle_personal"
                                selected={personalToggle}
                            />
                            <View
                                style={{
                                    display: personalToggle ? 'flex' : 'none',
                                    flexDirection: 'row',
                                }}
                            >
                                <View style={styles.subMenuPadding}>
                                    <LinkInline
                                        subMenu
                                        id="11"
                                        iconName={RIGHT_VECTOR_ICON}
                                        title="Information"
                                        onPress={() => navigation.replace(PERSONAL_INFORMATION_SCREEN)}
                                        pressable
                                        eventName="tap_profile_personalInformation"
                                    />
                                    <LinkInline
                                        subMenu
                                        id="12"
                                        iconName={RIGHT_VECTOR_ICON}
                                        title="Identification"
                                        onPress={() => navigation.navigate(PERSONAL_IDENTIFICATION_SCREEN)}
                                        pressable
                                        eventName="tap_profile_personalIdentification"
                                    />
                                    <LinkInline
                                        subMenu
                                        id="13"
                                        iconName={RIGHT_VECTOR_ICON}
                                        title="Address"
                                        onPress={() => navigation.navigate(PERSONAL_ADDRESS_SCREEN)}
                                        pressable
                                        eventName="tap_profile_personalAddress"
                                    />
                                    <LinkInline
                                        subMenu
                                        id="14"
                                        iconName={RIGHT_VECTOR_ICON}
                                        title="Contact"
                                        onPress={() => navigation.navigate(PERSONAL_CONTACTS_SCREEN)}
                                        pressable
                                        eventName="tap_profile_personalContacts"
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                    <View>
                        <View style={businessToggle ? theme.styles.profileSelectedCategoryStyle : theme.styles.flexOne}>
                            <LinkInline
                                id="2"
                                iconName={BUSINESS_ICON}
                                title="Business"
                                onPress={() => {
                                    setPersonalToggle(false);
                                    setBusinessToggle(!businessToggle);
                                    setFinancialToggle(false);
                                }}
                                pressable
                                rightIcon
                                selected={businessToggle}
                                eventName="tap_toggle_business"
                            />
                            <View
                                style={{
                                    display: businessToggle ? 'flex' : 'none',
                                    flexDirection: 'row',
                                }}
                            >
                                <View style={styles.subMenuPadding}>
                                    <LinkInline
                                        subMenu
                                        id="21"
                                        iconName={RIGHT_VECTOR_ICON}
                                        title="Information"
                                        onPress={() => navigation.navigate(BUSINESS_INFORMATION_SCREEN)}
                                        pressable
                                        eventName="tap_profile_businessInformation"
                                    />
                                    <LinkInline
                                        subMenu
                                        id="22"
                                        iconName={RIGHT_VECTOR_ICON}
                                        title="Address"
                                        onPress={() => navigation.navigate(BUSINESS_ADDRESS_SCREEN)}
                                        pressable
                                        eventName="tap_profile_businessAddress"
                                    />
                                    <LinkInline
                                        subMenu
                                        id="23"
                                        iconName={RIGHT_VECTOR_ICON}
                                        title="Organization"
                                        onPress={() => navigation.navigate(BUSINESS_ORGANIZATION_SCREEN)}
                                        pressable
                                        eventName="tap_profile_businessOrganization"
                                    />
                                    {hasShareholders && (
                                        <LinkInline
                                            subMenu
                                            id="24"
                                            iconName={RIGHT_VECTOR_ICON}
                                            title="Shareholders"
                                            onPress={() => navigation.navigate(BUSINESS_SHAREHOLDERS_SCREEN)}
                                            pressable
                                            eventName="tap_profile_shareholders"
                                        />
                                    )}
                                </View>
                            </View>
                        </View>
                    </View>
                    <View>
                        <View
                            style={financialToggle ? theme.styles.profileSelectedCategoryStyle : theme.styles.flexOne}
                        >
                            <LinkInline
                                id="3"
                                iconName={FINANCIAL_ICON}
                                title="Financial"
                                onPress={() => {
                                    setPersonalToggle(false);
                                    setBusinessToggle(false);
                                    setFinancialToggle(!financialToggle);
                                }}
                                pressable
                                rightIcon
                                selected={financialToggle}
                                eventName="tap_toggle_financial"
                            />
                            <View
                                style={{
                                    display: financialToggle ? 'flex' : 'none',
                                    flexDirection: 'row',
                                }}
                            >
                                <View style={styles.subMenuPadding}>
                                    <LinkInline
                                        subMenu
                                        id="32"
                                        iconName={RIGHT_VECTOR_ICON}
                                        title="Bank account"
                                        onPress={() => navigation.navigate(FINANCIAL_BANK_INFORMATION_SCREEN)}
                                        pressable
                                        eventName="tap_profile_bankAccount"
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={[theme.styles.iconTopMarginFix, theme.styles.inputMarginBottom, {marginTop: 20}]}>
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text="ACCOUNT SECURITY"
                        otherColor={theme.colors.COLOR_GRAY_DARK}
                    />
                </View>
                <LinkInline
                    id="4"
                    iconName={CHANGE_PASSWORD_ICON}
                    title="Change password"
                    onPress={() => navigation.navigate(CHANGE_PASSWORD_SCREEN)}
                    pressable
                    rightIcon
                    eventName="tap_profile_changePassword"
                />
                <View style={[theme.styles.iconTopMarginFix, theme.styles.inputMarginBottom, {marginTop: 20}]}>
                    <Title titleType={TEXT_TYPE_SUBTITLE} text="ABOUT US" otherColor={theme.colors.COLOR_GRAY_DARK} />
                </View>
                <LinkInline
                    id="5"
                    iconName={ABOUT_US_ICON}
                    title="About us"
                    onPress={() =>
                        openExternalLink({
                            navigation,
                            url: 'https://lendigo.ng/company/about-lendigo/',
                            webViewData: {
                                sourcePage: PROFILE_MENU_SCREEN,
                                sourceScreen: 'profile',
                                name: 'aboutUs',
                                title: 'About us',
                            },
                        })
                    }
                    pressable
                    rightIcon
                    eventName="tap_profile_aboutUs"
                />
                <LinkInline
                    id="6"
                    iconName={PRIVACY_ICON}
                    title="Privacy policy"
                    onPress={() =>
                        openExternalLink({
                            navigation,
                            url: 'https://lendigo.ng/privacy-policy/',
                            webViewData: {
                                sourcePage: PROFILE_MENU_SCREEN,
                                sourceScreen: 'profile',
                                name: 'privacyPolicy',
                                title: 'Privacy policy',
                            },
                        })
                    }
                    pressable
                    rightIcon
                    eventName="tap_profile_privacyPolicy"
                />
                <LinkInline
                    id="7"
                    iconName={TERMS_ICON}
                    title="Terms and conditions"
                    onPress={() =>
                        openExternalLink({
                            navigation,
                            url: 'https://lendigo.ng/terms-conditions/',
                            webViewData: {
                                sourcePage: PROFILE_MENU_SCREEN,
                                sourceScreen: 'profile',
                                name: 'termsAndConditions',
                                title: 'Terms and conditions',
                            },
                        })
                    }
                    pressable
                    rightIcon
                    eventName="tap_profile_termsAndConditions"
                />
                <LinkInline
                    id="8"
                    iconName={FAQS_ICON}
                    title="FAQ"
                    onPress={() =>
                        openExternalLink({
                            navigation,
                            url: 'https://lendigo.ng/support/faqs/',
                            webViewData: {
                                sourcePage: PROFILE_MENU_SCREEN,
                                sourceScreen: 'profile',
                                name: 'faqs',
                                title: 'FAQ',
                            },
                        })
                    }
                    pressable
                    rightIcon
                    eventName="tap_profile_faqs"
                />
                <View
                    style={[
                        styles.menuMargin,
                        {
                            paddingTop: 10,
                            borderTopLeftRadius: 8,
                            borderTopRightRadius: 18,
                            borderTopWidth: 0.5,
                            borderTopColor: theme.colors.COLOR_GRAY,
                        },
                    ]}
                >
                    <LinkInline
                        id="9"
                        iconName={LOGOUT_ICON}
                        title="Logout"
                        onPress={() => dispatch(logout())}
                        pressable
                        rightIcon
                        eventName="tap_logout"
                    />
                    <View style={theme.styles.verticalSpace}>
                        <Title
                            titleType={TEXT_TYPE_SUBTITLE}
                            text={`Version ${APP_VERSION}`}
                            otherColor={theme.colors.COLOR_GREEN_DARK}
                            textAlignCenter
                        />
                    </View>
                </View>
            </View>
        </NavContainer>
    );
};

export default ProfileMenu;
