import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {InstallmentType} from '../constants/typesConstants';

// Navigation Types
type RootStackParamList = {
    [key: string]:
        | undefined
        | {
              // add here if navigation has params
              installment?: InstallmentType;
              sourcePage?: string;
              sourceScreen?: string;
              name?: string;
              title?: string;
              url?: string;
              token?: string;
              goBackAction?: () => void;
              payload?: {
                  sourcePage: string;
                  sourceScreen: string;
                  name: string;
                  title: string;
                  url: string;
              };
              provider?: string;
          };
};

export type NavigationProps = StackNavigationProp<RootStackParamList>;

const useAppNavigation = () => useNavigation<NavigationProps>();

export default useAppNavigation;
