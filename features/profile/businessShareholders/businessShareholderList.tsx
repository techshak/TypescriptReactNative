import {isFulfilled} from '@reduxjs/toolkit';
import React from 'react';
import {View} from 'react-native';
import BusinessShareholderCard from './businessShareholderCard/businessShareholderCard';
import LabelButton from '../../../components/labelButton/labelButton';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import {useAppDispatch} from '../../../store';
import theme from '../../../styles/theme';
import {showMessage} from '../../home/homeSlice';
import {Shareholder, submitBusinessDeleteShareholder} from '../businessOrganization/businessOrganizationSlice';
import {SHAREHOLDER_COMPONENT_DETAILS} from './businessShareholders';

interface BusinessShareholdersListProps {
    shareholders: Shareholder[];
    setShareholders: (shareholder: Shareholder[]) => void;
    setShowShareholdersComponent: (arg: string) => void;
    setSelectedShareholder: (shareholder: Shareholder) => void;
    canContinueApplication: boolean;
}

const BusinessShareholdersList: React.FC<BusinessShareholdersListProps> = ({
    shareholders,
    setShareholders,
    setShowShareholdersComponent,
    setSelectedShareholder,
    canContinueApplication,
}) => {
    const dispatch = useAppDispatch();
    // Delete shareholder api call
    const submitDelete = async (shareholder_user_id: string) => {
        const result = await dispatch(submitBusinessDeleteShareholder({shareholderId: shareholder_user_id}));
        if (isFulfilled(result)) {
            if (shareholders) {
                const newList = shareholders.filter((el) => el.user_id !== shareholder_user_id);
                if (newList) {
                    setShareholders(newList);
                }
            }
        }
    };
    return (
        <View>
            <View>
                {shareholders.length === 0 ? (
                    <View style={[theme.styles.itemCentered]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} text="Please add shareholders" />
                    </View>
                ) : (
                    shareholders.map((shareholder: Shareholder) => (
                        <View key={shareholder.id}>
                            <BusinessShareholderCard
                                businessShareholder={shareholder}
                                deleteShareholder={submitDelete}
                                editShareholder={() => {
                                    setShowShareholdersComponent(SHAREHOLDER_COMPONENT_DETAILS);
                                    setSelectedShareholder(shareholder);
                                }}
                            />
                        </View>
                    ))
                )}
                <View style={[theme.styles.itemCentered, theme.styles.contentMarginTop]}>
                    <LabelButton
                        title="ADD SHAREHOLDER"
                        textColor={theme.colors.COLOR_PRIMARY}
                        onPress={() => setShowShareholdersComponent(SHAREHOLDER_COMPONENT_DETAILS)}
                        disabled={false}
                        eventName="tap_addShareholder"
                    />
                </View>
            </View>
            {canContinueApplication && (
                <PrimaryButton
                    title="Save"
                    onPress={() => dispatch(showMessage())}
                    disabled={false}
                    eventName="tap_shareholders_save"
                />
            )}
        </View>
    );
};

export default BusinessShareholdersList;
