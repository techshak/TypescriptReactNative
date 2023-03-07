import React from 'react';
import {Platform, View} from 'react-native';
import theme from '../../styles/theme';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import useGetUpdates from '../../hooks/useGetUpdates';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../components/title/title';
import Icon from '../../components/icon/icon';
import { EMAIL_VECTOR_ICON } from '../../components/icon/svgIcons';
import { Text } from 'react-native-paper';
import styles from './authStyles';
import LabelButton from '../../components/labelButton/labelButton';
import { openInbox } from 'react-native-email-link';
import useAppNavigation from '../../hooks/useAppNavigation';
import { RESEND_EMAIL_CONFIRMATION_SCREEN } from '../../constants/screenConstants';

const EmailConfirmationPending: React.FC = () => {
    useGetUpdates();
    const navigation = useAppNavigation();

    return (
        <View style={{flex: 1}}>
            <View style={{flex: 1, paddingHorizontal: 20, bottom: 20}}>
                <View style={{flex: 1}}>
                    <View style={[{
                        flexGrow: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingHorizontal: 30,
                    }]}>
                        <View style={[theme.styles.verticalSpace, theme.styles.biggerMarginBottom]}>
                            <Icon
                                name={EMAIL_VECTOR_ICON}
                                size={112}
                            />
                        </View>
                        <Title text='Confirm Email' bold titleType={TEXT_TYPE_TITLE} />
                        <Title
                            text='We sent a validation email to you. Please go to your email and validate it to continue your account creation.'
                            titleType={TEXT_TYPE_SUBTITLE}
                            textAlignCenter
                            otherColor={theme.colors.COLOR_GRAY_DARK}
                        />
                    </View>
                    <View style={[{justifyContent: 'flex-end'}]}>
                        <PrimaryButton
                            title='Open Mail App'
                            onPress={() => openInbox()}
                            disabled={false}
                            eventName="tap_event_goToEmailApp"
                        />
                    </View>
                    <View>
                        <View style={[theme.styles.buttonWrapper]}>
                            <Text style={[theme.styles.otherTextStyle, {flex: 1, textAlign: 'right'}]}>
                                Didn't get mail?
                            </Text>
                            <View
                                style={[
                                    {flex: 1, marginLeft: 5},
                                    Platform.OS === 'web' ? styles.webLineHeight : null,
                                ]}
                            >
                                <LabelButton
                                    title="Click Here"
                                    onPress={() => navigation.replace(RESEND_EMAIL_CONFIRMATION_SCREEN)}
                                    disabled={false}
                                    textColor={theme.colors.COLOR_PRIMARY}
                                    eventName="tap_emailVerification_returnToApp"
                                    bold
                                    underline
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default EmailConfirmationPending;
