import React from 'react';
import {Dimensions, View, Platform} from 'react-native';
// import {PieChart} from 'react-native-svg-charts';
// import {faCircle} from '@fortawesome/free-solid-svg-icons';
import theme from '../../styles/theme';
import styles from './circularGraphStyles';
import {formatNumber} from '../../utils/utils';
import {NAIRA_SYMBOL} from '../../constants/constants';
import Icon from '../icon/icon';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../title/title';

export interface ElementCircularGraphProps {
    label: string;
    amount: number | string;
}

export interface CircularGraphDataProps {
    data: ElementCircularGraphProps[];
}

interface PieDataElementType {
    amount: number;
    key: string;
    svg: {
        fill: string;
    };
}
const CircularGraph: React.FC<CircularGraphDataProps> = ({data}) => {
    const colors = [theme.colors.COLOR_BLUE, theme.colors.COLOR_BLUE_LIGHT, theme.colors.COLOR_CRITICAL];

    // const windowWidth = Dimensions.get('window').width;
    // const windowHeight = Dimensions.get('window').height;

    const pieData: PieDataElementType[] = data.map((element: ElementCircularGraphProps, index: number) => ({
        amount: Number(element.amount),
        key: element.label,
        svg: {fill: colors[index]},
    }));

    return (
        <View style={theme.styles.topBarStyle}>
            <View style={[theme.styles.flexThree]}>
                {/* <PieChart
                    style={{
                        backgroundColor: 'transparent',
                        height: windowHeight * 0.22,
                        width: windowWidth * 0.5,
                    }}
                    valueAccessor={({item}) => item.amount}
                    data={pieData}
                    outerRadius="100%"
                    innerRadius={Platform.OS === 'web' ? '90%' : '92%'}
                >
                    <View style={styles.textInsideGraph}>
                        <Title titleType={TEXT_TYPE_TITLE} text="AMOUNT DUE" />
                        <View style={styles.amountInsideGraph}>
                            {/* amount due */}
                {/* <Title titleType={TEXT_TYPE_SUBTITLE} text={`${NAIRA_SYMBOL} ${formatNumber(data[1]!.amount)}`} bold />
                        </View>
                    </View>
                </PieChart> */}
            </View>
            {/* LABELS */}
            <View style={[theme.styles.flexTwo, styles.amounts]}>
                {pieData.map((element, index: number) => {
                    return (
                        <View style={theme.styles.flexRow}>
                            <View style={styles.graphLabelsPosition}>
                                <Icon name={'faCircle'} size={10} color={colors[index]} />
                            </View>
                            <View style={styles.amountMargin}>
                                <Title
                                    titleType={TEXT_TYPE_SUBTITLE}
                                    text={element.key}
                                    otherColor={theme.colors.COLOR_GRAY_DARK}
                                />
                                <Title
                                    titleType={TEXT_TYPE_SUBTITLE}
                                    text={`${NAIRA_SYMBOL} ${formatNumber(element.amount)}`}
                                />
                            </View>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};

export default CircularGraph;
