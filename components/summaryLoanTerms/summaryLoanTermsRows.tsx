import React from 'react';
import {View} from 'react-native';
// import theme from '../../styles/theme';
import SummaryRow from '../summaryRow/summaryRow';
// import AppPressable from '../pressables/pressableElement';
import {SummaryLoanTermsRowsTypes} from '../../features/loanApplication/loanApplicationSlice';
// import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';

interface SummaryLoanTermsRowProps {
    loanTerm: SummaryLoanTermsRowsTypes;
}

const SummaryLoanTermsRows: React.FC<SummaryLoanTermsRowProps> = ({loanTerm}: SummaryLoanTermsRowProps) => {
    // const [displayInfo, setDisplayInfo] = useState(false);

    let summaryText = '';
    if (loanTerm.min_value) {
        summaryText = summaryText.concat(`Starting from ${loanTerm.min_value} `);
    }
    if (loanTerm.max_value) {
        summaryText = summaryText.concat(`Up to ${loanTerm.max_value}`);
    }

    return (
        <View>
            {/* <View> */}
            <SummaryRow label={loanTerm.field} value={''} bold extraText={summaryText} />
                {/*             
                {loanTerm.warning_text && (
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text={loanTerm.warning_text}
                        otherColor={theme.colors.COLOR_GRAY_DARK}
                    />
                )}
            </View> */}
            {/* {loanTerm.info_text_button && (
                <AppPressable
                    onPress={() => {
                        setDisplayInfo(!displayInfo);
                    }}
                    eventName="tap_show_details_loan_app"
                >
                    <View style={[theme.styles.inputMarginBottom, {marginTop: 8}]}>
                        <Title
                            titleType={TEXT_TYPE_SUBTITLE}
                            text={loanTerm.info_text_button}
                            otherColor={theme.colors.COLOR_HYPER_BLUE}
                        />
                    </View>
                </AppPressable>
            )} */}
            {/* {displayInfo && <Title titleType={TEXT_TYPE_SUBTITLE} text={loanTerm.info_text} />} */}
        </View>
    );
};

export default SummaryLoanTermsRows;
