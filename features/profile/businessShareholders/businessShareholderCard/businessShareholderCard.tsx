import React from 'react';
import {View} from 'react-native';
// import {faTrash} from '@fortawesome/free-solid-svg-icons';
import theme from '../../../../styles/theme';
import styles from './businessShareholderCardStyles';
import Icon from '../../../../components/icon/icon';
import AppTouchable from '../../../../components/pressables/touchableElement';
import {Shareholder} from '../../businessOrganization/businessOrganizationSlice';
import {Text} from 'react-native-paper';

interface BusinessShareholderDetailsType {
    businessShareholder: Shareholder;
    deleteShareholder: (val: string) => void;
    editShareholder: () => void;
}

const BusinessShareholderCard: React.FC<BusinessShareholderDetailsType> = ({
    businessShareholder,
    deleteShareholder,
    editShareholder,
}: BusinessShareholderDetailsType) => {
    return (
        <View style={[theme.styles.verticalSpace, theme.styles.flexThreeColumn]}>
            <View style={[styles.cardBackground, {borderWidth: 0.3, borderColor: theme.colors.COLOR_GRAY_LIGHT}]}>
                <AppTouchable onPress={editShareholder} eventName="tap_shareholder_edit">
                    <View style={styles.messageContainer}>
                        <View style={[styles.messageContainerSpacing, theme.styles.contentMarginTop]}>
                            <Text style={styles.accountNumberText}>{`ROLE: ${businessShareholder.roles}`}</Text>
                            <Text style={styles.accountNumberText}>{`${businessShareholder.first_name}`}</Text>
                            <Text style={styles.accountNumberText}>{`${businessShareholder.last_name}`}</Text>
                            <Text style={styles.accountNumberText}>{`${businessShareholder.email}`}</Text>
                        </View>
                    </View>
                </AppTouchable>
                <AppTouchable
                    style={[
                        styles.cardDeleteBackground,
                        theme.styles.flexOne,
                        {backgroundColor: theme.colors.COLOR_GRAY_LIGHT, paddingVertical: 8},
                        theme.styles.contentMarginTop,
                    ]}
                    onPress={() => deleteShareholder(businessShareholder.user_id)}
                    eventName="tap_shareholder_delete"
                >
                    <Icon name={'faTrash'} color={theme.colors.COLOR_CRITICAL} size={30} />
                </AppTouchable>
            </View>
        </View>
    );
};

export default BusinessShareholderCard;
