import DeviceInfo from 'react-native-device-info';
import {Dimensions, NativeModules, PermissionsAndroid} from 'react-native';
import Contacts, {Contact} from 'react-native-contacts';
import Geolocation, {GeoError, GeoPosition} from 'react-native-geolocation-service';
import {parseNumberi18Format} from './utils';
import {
    DeviceApplicationPayload,
    sendDeviceApplications,
    sendSystemData,
    SystemDataPayload,
    sendUserContacts,
    sendUserLocation,
    UserContactsPayload,
    UserLocation,
} from '../features/device/deviceSlice';
import reportError from './crashlytics/crashlytics';
import {store} from '../store';

const {InstalledAppsList} = NativeModules;

export const getSystemData = async (dispatch: typeof store.dispatch) => {
    const data: SystemDataPayload = {
        manufacturer: await DeviceInfo.getManufacturer(),
        brand: DeviceInfo.getBrand(),
        model: DeviceInfo.getModel(),
        device_id: DeviceInfo.getDeviceId(),
        unique_id: DeviceInfo.getUniqueId(),
        system_name: DeviceInfo.getSystemName(),
        system_version: DeviceInfo.getSystemVersion(),
        battery_level: await DeviceInfo.getBatteryLevel(),
        carrier: await DeviceInfo.getCarrier(),
        device_name: await DeviceInfo.getDeviceName(), // The name of the device given by the user
        device_width: Dimensions.get('window').width,
        device_height: Dimensions.get('window').height,
    };

    dispatch(sendSystemData(data));
};

interface DeviceAppsInfoType {
    applicationName: string;
    applicationLabel: string;
    lastModifiedDate: number;
    installationDate: number;
}

export const getInstalledApps = async (dispatch: typeof store.dispatch) => {
    const appsList = await InstalledAppsList.getAppsList();

    const formattedAppsList: DeviceApplicationPayload[] = appsList.map((app: DeviceAppsInfoType) => ({
        application_name: app.applicationName,
        application_label: app.applicationLabel,
        last_modified_date: app.lastModifiedDate && Number(app.lastModifiedDate),
        install_date: app.installationDate && Number(app.installationDate),
    }));

    dispatch(sendDeviceApplications(formattedAppsList));
};

export const requestReadContactsPermission = async () => {
    try {
        await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_CONTACTS);
    } catch (err) {
        reportError(err);
    }
};

export const getPhoneContacts = async (dispatch: typeof store.dispatch) => {
    const granted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.READ_CONTACTS);

    if (granted) {
        const contacts = await Contacts.getAll();
        const formattedContactList: UserContactsPayload[] = contacts.map((contact: Contact) => {
            const data = {
                name: `${(contact.givenName && contact.givenName.replace('\x00', '')) || ''} ${
                    (contact.middleName && contact.middleName.replace('\x00', '')) || ''
                } ${(contact.familyName && contact.familyName.replace('\x00', '')) || ''}`,
                email_addresses: contact.emailAddresses,
                phone_numbers: contact.phoneNumbers.map((item) => {
                    const it = item;
                    it.number = it.number && parseNumberi18Format(it.number.replace('\x00', ''));
                    it.label = it.label && it.label.replace('\x00', '');
                    return it;
                }),
                job_title: contact.jobTitle && contact.jobTitle.replace('\x00', ''),
                note: contact.note && contact.note.replace('\x00', ''),
                postal_addresses: contact.postalAddresses,
            };
            return data;
        });

        dispatch(sendUserContacts(formattedContactList));
    }
};

export const requestLocationPermissions = async () => {
    try {
        await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
        ]);
    } catch (err) {
        reportError(err);
    }
};

export const sendLocation = (dispatch: typeof store.dispatch, userId: string) => {
    Geolocation.getCurrentPosition(
        (position: GeoPosition) => {
            const data: UserLocation = {
                location: [
                    {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        accuracy: position.coords.accuracy,
                        date: position.timestamp,
                    },
                ],
                userId,
            };
            dispatch(sendUserLocation(data));
        },
        (error: GeoError) => reportError(error),
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
};

export const getUserLocation = async (dispatch: typeof store.dispatch, userId: string) => {
    const coarseGranted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION);
    if (coarseGranted) {
        sendLocation(dispatch, userId);
    } else {
        const fineGranted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
        if (fineGranted) {
            sendLocation(dispatch, userId);
        }
    }
};
