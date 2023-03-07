import React from 'react';
import {View} from 'react-native';

// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import theme from '../../../styles/theme';
import Icon from '../../../components/icon/icon';
import useAppNavigation from '../../../hooks/useAppNavigation';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import {PROFILE_SCREEN} from '../../../constants/screenConstants';
import MonoCard from '../../../components/monoCard/monoCard';
import OkraCard from '../../../components/okraCard/okraCard';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../../components/title/title';

const AddBankAccount: React.FC = () => {
    const navigation = useAppNavigation();

    return (
        <NavContainer currentTab={PROFILE_SCREEN}>
            <View style={theme.styles.flexRow}>
                <AppPressable
                    style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                    onPress={navigation.goBack}
                    eventName="tap_profile_bankAccount"
                >
                    <View style={theme.styles.profileLeftArrow}>
                        <Icon name={'faArrowLeft'} />
                    </View>
                </AppPressable>
                <View style={theme.styles.flexTen}>
                    <Title titleType={TEXT_TYPE_TITLE} text="Bank account information" />
                </View>
            </View>
            <View style={[theme.styles.verticalSpace, theme.styles.contentMarginTop]}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text="Connect Bank Account" />
            </View>
            <View>
                <View style={theme.styles.verticalSpace}>
                    <MonoCard />
                </View>
                <View style={theme.styles.itemCentered}>
                    <Title titleType={TEXT_TYPE_SUBTITLE} text="OR" />
                </View>
                <View style={theme.styles.verticalSpace}>
                    <OkraCard />
                </View>
            </View>
        </NavContainer>
    );
};

export default AddBankAccount;
