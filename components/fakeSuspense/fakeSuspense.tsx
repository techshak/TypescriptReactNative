import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useState, ReactNode} from 'react';
import {View} from 'react-native';
import {useAppSelector} from '../../store';
import Spinner from '../spinner/spinner';

interface SuspenseProps {
    children: ReactNode;
    delay: number;
}

const FakeSuspense: React.FC<SuspenseProps> = ({children, delay}) => {
    const isLoading = useAppSelector((state) => state.auth.isLoading);
    const [isShown, setIsShown] = useState(false);

    useFocusEffect(
        useCallback(() => {
            if (!isLoading) {
                setTimeout(() => {
                    setIsShown(true);
                }, delay);
            }
        }, [isLoading, delay]),
    );

    if (!isLoading && isShown) {
        return <View>{children}</View>;
    }

    return <Spinner />;
};

export default FakeSuspense;
