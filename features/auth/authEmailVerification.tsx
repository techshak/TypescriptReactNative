import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import {userConfirmEmail} from './authSlice';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import {HOME_SCREEN, SIGN_IN_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import {ErrorType} from '../../constants/typesConstants';
// import NavContainer from '../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../store';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../components/title/title';
import Icon from '../../components/icon/icon';
import { APPMESSAGE_CHECK_CIRCLE } from '../../components/icon/svgIcons';

interface EmailVerificationTypes {
    route: {
        params: {token: string};
    };
}

const EmailVerification: React.FC<EmailVerificationTypes> = ({route}) => {
    const {params} = route;
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const {signedIn} = useAppSelector((state) => ({
        signedIn: state.auth.token,
    }));

    const [showMessage, setShowMessage] = useState(false);
    const [errors, setErrors] = useState<ErrorType>();

    const emailVerificationMessage = async () => {
        setShowMessage(false);
        const verificationToken = params ? params.token : '';
        const result = await dispatch(userConfirmEmail({token: verificationToken}));
        if (isFulfilled(result)) {
            setShowMessage(true);
        } else {
            setShowMessage(false);
            setErrors(result.payload);
        }
    };
    // VERIFY EMAIL
    useEffect(() => {
        emailVerificationMessage();
    }, []);

    const navigateApp = () => {
        if (signedIn) {
            navigation.replace(HOME_SCREEN);
        } else {
            navigation.replace(SIGN_IN_SCREEN);
        }
    };

    return (
        // <NavContainer
        //     errors={errors}
        //     otherComponents={
        //         showMessage ? (
        //             <View style={theme.styles.itemCentered}>
        //                 <Title
        //                     titleType={TEXT_TYPE_SUBTITLE}
        //                     text="Your email was verified successfully!"
        //                     otherColor={theme.colors.COLOR_PRIMARY}
        //                 />
        //             </View>
        //         ) : null
        //     }
        // >
        //     <View style={[theme.styles.buttonWrapper]}>
        //         <PrimaryButton
        //             disabled={false}
        //             title="RETURN TO APP"
        //             onPress={navigateApp}
        //             eventName="tap_emailVerification_returnToApp"
        //         />
        //     </View>
        // </NavContainer>
        <>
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
                                    name={APPMESSAGE_CHECK_CIRCLE}
                                    size={112}
                                />
                            </View>
                            <Title text='Successful' bold titleType={TEXT_TYPE_TITLE} />
                            <Title
                                text='your email is validated. You can now continue your account creation.'
                                titleType={TEXT_TYPE_SUBTITLE}
                                textAlignCenter
                                otherColor={theme.colors.COLOR_GRAY_DARK}
                            />
                        </View>
                        <View style={[{justifyContent: 'flex-end'}]}>
                            <PrimaryButton
                                title='Continue'
                                onPress={navigateApp}
                                disabled={false}
                                eventName="tap_event_goToEmailApp"
                            />
                        </View>
                    </View>
                </View>
            </View>
        </>
    );
};

export default EmailVerification;
