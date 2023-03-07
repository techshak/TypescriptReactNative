import React, {useState} from 'react';
import {View} from 'react-native';
import theme from '../../../styles/theme';
import Icon from '../../../components/icon/icon';
import {PROFILE_MENU_SCREEN} from '../../../constants/screenConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import {useAppSelector} from '../../../store';
import {Shareholder} from '../businessOrganization/businessOrganizationSlice';
import Spinner from '../../../components/spinner/spinner';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import BusinessShareholdersList from './businessShareholderList';
import BusinessShareholderDetails from './businessShareholdersDetails';
import {ErrorType} from '../../../constants/typesConstants';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

export const SHAREHOLDER_COMPONENT_LIST = 'list';
export const SHAREHOLDER_COMPONENT_DETAILS = 'details';

const BusinessShareholders: React.FC = () => {
    const navigation = useAppNavigation();

    const {shareholders, messages} = useAppSelector((state) => {
        return {
            shareholders: state.home.business_data.business_organization
                ? state.home.business_data.business_organization.shareholder_data
                : [],
            messages: state.home.appMessages,
        };
    });

    // Primary bank account
    const [shareholdersLocal, setShareholdersLocal] = useState(shareholders);
    const [showShareholderComponent, setShowShareholdersComponent] = useState(SHAREHOLDER_COMPONENT_LIST);
    const [selectedShareholder, setSelectedShareholder] = useState<Shareholder | undefined>();
    const [errors, setErrors] = useState<undefined | ErrorType>();

    let content = <Spinner />;

    if (showShareholderComponent === SHAREHOLDER_COMPONENT_LIST && shareholdersLocal) {
        content = (
            <BusinessShareholdersList
                shareholders={shareholdersLocal}
                setShareholders={setShareholdersLocal}
                setShowShareholdersComponent={setShowShareholdersComponent}
                setSelectedShareholder={setSelectedShareholder}
                canContinueApplication={!!messages && shareholdersLocal.length > 0}
            />
        );
    } else if (showShareholderComponent === SHAREHOLDER_COMPONENT_DETAILS) {
        content = (
            <BusinessShareholderDetails
                businessShareholder={selectedShareholder}
                shareholders={shareholdersLocal}
                setShareholders={setShareholdersLocal}
                setShowShareholdersComponent={setShowShareholdersComponent}
                setSelectedShareholder={setSelectedShareholder}
                errors={errors}
                setErrors={setErrors}
            />
        );
    }

    return (
        <NavContainer errors={errors}>
            <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                <AppPressable
                    style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                    onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                    eventName="tap_shareholders_profile"
                >
                    <View style={theme.styles.profileLeftArrow}>
                        <Icon name={LEFT_VECTOR_ICON} />
                    </View>
                </AppPressable>
                <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                    <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Shareholder information" />
                </View>
            </View>
            {content}
        </NavContainer>
    );
};

export default BusinessShareholders;
