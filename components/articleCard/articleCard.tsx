import React from 'react';
import {Image, Text, View} from 'react-native';
import theme from '../../styles/theme';

interface ArticleCardProps {
    imgUri: string;
    text: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({imgUri, text}: ArticleCardProps) => (
    <View>
        <Image source={{uri: imgUri}} />
        <Text style={theme.styles.fontStyle}>{text}</Text>
    </View>
);

export default ArticleCard;
