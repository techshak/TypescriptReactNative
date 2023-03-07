import React, {ReactNode} from 'react';
import {View} from 'react-native';
import {Text} from 'react-native-paper';
import theme from '../../styles/theme';
import Icon from '../icon/icon';
import PrimaryButton from '../primaryButton/primaryButton';
import Logo from '../logo/logo';
import {useAppDispatch, useAppSelector} from '../../store';
import {hideMessage} from '../../features/home/homeSlice';
import styles from './appMessagesStyles';
import { APPMESSAGE_CHECK_CIRCLE } from '../icon/svgIcons';
import Title, { TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE } from '../title/title';

export interface AppMessageProps {
    title: string;
    message: string;
    iconType?: string;
    iconColor?: string;
    iconSize?: number;
    buttonText: string;
    hasLogo?: boolean;
    actionButton?: () => void;
}

const AppMessages: React.FC<{children: ReactNode; isHomeContainer: boolean}> = ({children, isHomeContainer}) => {
    const dispatch = useAppDispatch();
    const appMessages = useAppSelector((state) => state.home.appMessages);

    const showMessage = appMessages && appMessages.messages && appMessages.display;

    let clear = () => {};
    let message: AppMessageProps | null = null;

    if (showMessage) {
        message = appMessages.messages[0];
        clear = () => {
            dispatch(hideMessage());
            if (message && message.actionButton) {
                message.actionButton();
            }
        };
    }

    return (
        <>
            <View
                style={
                    showMessage
                        ? {display: 'none'}
                        : [isHomeContainer ? theme.styles.mainHomeContainer : theme.styles.mainContainer]
                }
            >
                {children}
            </View>
            <View style={showMessage ? [{flex: 1}] : {display: 'none'}}>
                <View style={{flex: 1, paddingHorizontal: 20, bottom: 20}}>
                    {!!message && (
                        <View style={{flex: 1}}>
                            {message.hasLogo && (
                                <View style={theme.styles.itemCentered}>
                                    <Logo />
                                </View>
                            )}

                            <View style={[{
                                flexGrow: 1,
                                justifyContent: 'center',
                                alignItems: 'center',
                                paddingHorizontal: 30,
                            }]}>
                                <View style={[theme.styles.verticalSpace, theme.styles.biggerMarginBottom]}>
                                    {/* TODO add icon */}
                                    <Icon
                                        // name={message.iconType || APPMESSAGE_CHECK_CIRCLE}
                                        name={APPMESSAGE_CHECK_CIRCLE}
                                        color={message.iconColor}
                                        size={112}
                                    />
                                </View>
                                <Title text={message.title} bold titleType={TEXT_TYPE_TITLE} />
                                <Title text={message.message} titleType={TEXT_TYPE_SUBTITLE} textAlignCenter otherColor={theme.colors.COLOR_GRAY_DARK} />
                            </View>
                            <View style={[{justifyContent: 'flex-end'}]}>
                                <PrimaryButton
                                    title={message.buttonText}
                                    onPress={clear}
                                    disabled={false}
                                    eventName="tap_event_exitMessage"
                                />
                            </View>
                        </View>
                    )}
                </View>
            </View>
        </>
    );
};

export default AppMessages;
