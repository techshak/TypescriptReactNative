import React from 'react';
import {View, Platform, Text, Dimensions, Linking} from 'react-native';
import Modal from 'react-native-modal';
// import {faAngry, faSmile, faGrinBeam, faMehBlank, faSadTear} from '@fortawesome/free-solid-svg-icons';
import theme from '../../styles/theme';
import Icon from '../icon/icon';
import LabelButton from '../labelButton/labelButton';
import styles from './shareExperienceStyles';
import {useAnalytics} from '../../utils/analytics/analytics';
import {BREAK_POINT_WIDTH, PLAY_STORE_URL} from '../../constants/constants';
import {submitUserRating, SubmitUserRatingPayload} from '../../features/home/homeSlice';
import AppTouchable from '../pressables/touchableElement';
import {useAppDispatch} from '../../store';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../title/title';

interface ShareExperienceModalsProps {
    closeModal: () => void;
    closeAfterModal: () => void;
    userChosenRating: (choice: number) => void;
    isModalVisible: boolean;
    isAfterModalVisible: boolean;
    reviewNumber: number;
    eventName: string;
}

const ShareExperienceModals: React.FC<ShareExperienceModalsProps> = ({
    closeModal,
    closeAfterModal,
    userChosenRating,
    isModalVisible,
    isAfterModalVisible,
    reviewNumber,
    eventName,
}) => {
    const dispatch = useAppDispatch();
    const {logEventWithExtraProperties} = useAnalytics();

    const screenWidth = Dimensions.get('screen').width;

    // SUBMIT FORM DATA
    const submitForm = async (userRating: number) => {
        const payload: SubmitUserRatingPayload = {
            user_rating: userRating,
        };

        dispatch(submitUserRating(payload));
    };

    const userSubmitRating = (review: number, goToStore: boolean) => {
        logEventWithExtraProperties('tap_userRating_submit', {rating: review});
        // mark as review done and exit
        submitForm(review);
        // positive rating
        if (review > 3 && review <= 5) {
            if (goToStore) {
                Linking.openURL(PLAY_STORE_URL);
            }
        }
        closeAfterModal();
    };

    return (
        <View>
            <Modal
                isVisible={isModalVisible}
                onBackdropPress={closeModal}
                animationIn="slideInUp"
                animationOut="slideOutDown"
                style={theme.styles.modalStyle}
            >
                <View style={[theme.styles.itemCentered]}>
                    <Title titleType={TEXT_TYPE_TITLE} text="How was your experience with our service?" />
                    <View style={[theme.styles.flexRow, theme.styles.verticalSpace, theme.styles.contentMarginTop]}>
                        <AppTouchable
                            style={[
                                Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? null : styles.touchableSpace,
                            ]}
                            onPress={() => userChosenRating(1)}
                            eventName={eventName}
                        >
                            <View
                                style={[
                                    theme.styles.flexOne,
                                    Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH
                                        ? theme.styles.horizontalSpace
                                        : styles.iconHorizontalSpace,
                                    theme.styles.iconBox,
                                ]}
                            >
                                <Icon
                                    icon={'faAngry'}
                                    size={Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 40 : 25}
                                    color={theme.colors.COLOR_CRITICAL}
                                />
                                <Text style={theme.styles.verticalSpace}>I hated it!</Text>
                            </View>
                        </AppTouchable>
                        <AppTouchable
                            style={[
                                Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? null : styles.touchableSpace,
                            ]}
                            onPress={() => userChosenRating(2)}
                            eventName={eventName}
                        >
                            <View
                                style={[
                                    theme.styles.flexOne,
                                    Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH
                                        ? theme.styles.horizontalSpace
                                        : styles.iconHorizontalSpace,
                                    theme.styles.iconBox,
                                ]}
                            >
                                <Icon
                                    icon={'faSadTear'}
                                    size={Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 40 : 25}
                                    color={theme.colors.COLOR_OK}
                                />
                                <Text style={theme.styles.verticalSpace}>I didnt like it!</Text>
                            </View>
                        </AppTouchable>
                        <AppTouchable
                            style={[
                                Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? null : styles.touchableSpace,
                            ]}
                            onPress={() => userChosenRating(3)}
                            eventName={eventName}
                        >
                            <View
                                style={[
                                    theme.styles.flexOne,
                                    Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH
                                        ? theme.styles.horizontalSpace
                                        : styles.iconHorizontalSpace,
                                    theme.styles.iconBox,
                                ]}
                            >
                                <Icon
                                    icon={'faMehBlank'}
                                    size={Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 40 : 25}
                                    color={theme.colors.COLOR_GREEN_LIGHT}
                                />
                                <Text style={theme.styles.verticalSpace}>It was ok.</Text>
                            </View>
                        </AppTouchable>
                        <AppTouchable
                            style={[
                                Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? null : styles.touchableSpace,
                            ]}
                            onPress={() => userChosenRating(4)}
                            eventName={eventName}
                        >
                            <View
                                style={[
                                    theme.styles.flexOne,
                                    Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH
                                        ? theme.styles.horizontalSpace
                                        : styles.iconHorizontalSpace,
                                    theme.styles.iconBox,
                                ]}
                            >
                                <Icon
                                    icon={'faSmile'}
                                    size={Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 40 : 25}
                                    color={theme.colors.COLOR_GREEN}
                                />
                                <Text style={theme.styles.verticalSpace}>I liked it!</Text>
                            </View>
                        </AppTouchable>
                        <AppTouchable
                            style={[
                                Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? null : styles.touchableSpace,
                            ]}
                            onPress={() => userChosenRating(5)}
                            eventName={eventName}
                        >
                            <View
                                style={[
                                    theme.styles.flexOne,
                                    Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH
                                        ? theme.styles.horizontalSpace
                                        : styles.iconHorizontalSpace,
                                    theme.styles.iconBox,
                                ]}
                            >
                                <Icon
                                    icon={'faGrinBeam'}
                                    size={Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? 40 : 25}
                                    color={theme.colors.COLOR_GREEN_DARK}
                                />
                                <Text style={theme.styles.verticalSpace}>I loved it!</Text>
                            </View>
                        </AppTouchable>
                    </View>
                </View>
                <View style={[theme.styles.itemCentered, theme.styles.verticalSpace, styles.buttonMarginTop]}>
                    <LabelButton
                        title="RATE LATER"
                        textColor={theme.colors.COLOR_GRAY_DARK}
                        onPress={closeModal}
                        disabled={false}
                        eventName="tap_event_closeModal"
                    />
                </View>
            </Modal>
            {/* Modal after review */}
            <Modal
                isVisible={isAfterModalVisible}
                onBackdropPress={closeAfterModal}
                animationIn="slideInUp"
                animationOut="slideOutDown"
                style={theme.styles.modalStyle}
            >
                <View
                    style={[
                        theme.styles.itemCentered,
                        theme.styles.contentMarginTop,
                        Platform.OS === 'web' && screenWidth > BREAK_POINT_WIDTH ? null : styles.flexThreeStart,
                    ]}
                >
                    {reviewNumber <= 3 && reviewNumber >= 1 ? (
                        <Title titleType={TEXT_TYPE_TITLE} text="Thank you for your feedback!" />
                    ) : (
                        <View>
                            <Title titleType={TEXT_TYPE_TITLE} text="Thank you for your feedback!" />
                            {Platform.OS === 'web' ? (
                                <Title
                                    titleType={TEXT_TYPE_SUBTITLE}
                                    text="Please consider downloading the Lendigo Android App for a better experience."
                                />
                            ) : (
                                <Title
                                    titleType={TEXT_TYPE_SUBTITLE}
                                    text="You can help recommend Lendigo to others by leaving us a store review - We'd really appreciate it!"
                                />
                            )}
                        </View>
                    )}
                </View>
                <View
                    style={[
                        theme.styles.flexOne,
                        theme.styles.horizontalSpace,
                        theme.styles.itemCentered,
                        theme.styles.contentMarginTop,
                    ]}
                >
                    {reviewNumber <= 3 && reviewNumber >= 1 ? (
                        <LabelButton
                            title="CLOSE"
                            textColor={theme.colors.COLOR_GREEN_DARK}
                            onPress={() => userSubmitRating(reviewNumber, false)}
                            disabled={false}
                            eventName="tap_event_closeModal"
                        />
                    ) : (
                        <View style={[theme.styles.flexOneRow, theme.styles.itemCentered]}>
                            <LabelButton
                                title="CLOSE"
                                textColor={theme.colors.COLOR_GRAY_DARK}
                                onPress={() => userSubmitRating(reviewNumber, false)}
                                disabled={false}
                                eventName="tap_event_closeModal"
                            />
                            {Platform.OS === 'web' ? (
                                <LabelButton
                                    title="GO TO STORE"
                                    textColor={theme.colors.COLOR_GREEN_DARK}
                                    onPress={() => userSubmitRating(reviewNumber, true)}
                                    disabled={false}
                                    eventName="tap_navigate_store"
                                />
                            ) : (
                                <LabelButton
                                    title="RATE NOW"
                                    textColor={theme.colors.COLOR_GREEN_DARK}
                                    onPress={() => userSubmitRating(reviewNumber, true)}
                                    disabled={false}
                                    eventName="tap_event_submitRating"
                                />
                            )}
                        </View>
                    )}
                </View>
            </Modal>
        </View>
    );
};

export default ShareExperienceModals;
