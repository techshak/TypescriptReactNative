import React, {ReactNode} from 'react';
import {ScrollView} from 'react-native';
import theme from '../../styles/theme';

interface ContentContainerProps {
    isHomeContainer: boolean;
    children: ReactNode;
}

const ContentContainer: React.FC<ContentContainerProps> = ({isHomeContainer, children}) => (
    <ScrollView
        style={isHomeContainer ? theme.styles.radiusHomeContainer : theme.styles.radiusContainer}
        contentContainerStyle={{justifyContent: 'space-between', flexGrow: 1}}
    >
        {children}
    </ScrollView>
);

export default ContentContainer;
