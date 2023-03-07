import React from 'react';
import {View} from 'react-native';
import {lengthChoices, loanReasonChoices, periodicityChoices, titleChoices} from '../../utils/choices';
import {formatNumber, getLabel} from '../../utils/utils';
import {NAIRA_SYMBOL} from '../../constants/constants';
import theme from '../../styles/theme';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';

interface SummaryRowProps {
    label: string;
    value: string | number | boolean;
    fieldName?: string;
    bold?: boolean;
    extraText?: string;
    extraValue?: string | number | boolean;
}

const SummaryRow: React.FC<SummaryRowProps> = ({
    label,
    value,
    fieldName = '',
    bold = false,
    extraText = '',
    extraValue = '',
}) => {
    let newValue: string | number;

    /* eslint indent: [2, 4, {"SwitchCase": 1}] */
    switch (fieldName) {
        case 'loanAmount':
            if (typeof value == 'number') {
                newValue = NAIRA_SYMBOL + formatNumber(value);
            }
            break;
        case 'loanReason':
            if (typeof value == 'number') {
                newValue = getLabel(loanReasonChoices, value);
                break;
            }
            break;
        case 'periodicity':
            if (typeof value == 'number') {
                newValue = getLabel(periodicityChoices, value);
            }
            break;
        case 'tenor':
            if (typeof value == 'number') {
                newValue = getLabel(lengthChoices, value);
            }
            break;
        case 'title':
            if (typeof value == 'number') {
                newValue = getLabel(titleChoices, value);
            }
            break;
        case 'gender':
            if (typeof value == 'number' || typeof value == 'string') {
                if (value === 1) {
                    newValue = 'Male';
                } else if (value === 2) {
                    newValue = 'Female';
                }
            }
            break;
        case 'canProvideCheque':
            newValue = value.toString();
            break;
        default:
            if (typeof value !== 'string') {
                newValue = value.toString();
            } else {
                newValue = value;
            }
    }

    return (
        <View style={theme.styles.summaryLines}>
            <View style={theme.styles.flexOneRow}>
                <View style={{flex: 1, justifyContent: 'center'}}>
                    <Title 
                        titleType={TEXT_TYPE_SUBTITLE}
                        text={label}
                        biggerSubtitle
                        bold={bold}
                    />
                </View>
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'flex-end', paddingVertical: 15}}>
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text={newValue!}
                        biggerSubtitle
                        bold
                    />
                </View>
            </View>
            {extraText !== '' && (
                <View style={[theme.styles.flexOneRow, {bottom: 13}]}>
                    <View style={{justifyContent: 'center'}}>
                        <Title 
                            titleType={TEXT_TYPE_SUBTITLE}
                            text={extraText}
                            biggerSubtitle
                            otherColor={theme.colors.COLOR_GRAY_DARK}
                        />
                    </View>
                    <View style={{flex: 1, justifyContent: 'center', alignItems: 'flex-end', paddingBottom: 5}}>
                        <Title
                            titleType={TEXT_TYPE_SUBTITLE}
                            text={extraValue ? 'TODO wallet' : ''}
                            biggerSubtitle
                            otherColor={theme.colors.COLOR_GRAY_DARK}
                        />
                    </View>
                </View>
            )}
        </View>
    );
};

export default SummaryRow;
