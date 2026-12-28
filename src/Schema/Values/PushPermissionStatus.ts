/**
 * The OS-level push notification permission state.
 *
 * Provisional (iOS quiet notifications) is reported as `authorized` since it still
 * delivers. `notDetermined` means the user has not yet been asked.
 *
 * @packageDocumentation
 */
export enum PushPermissionStatus {
  authorized = "authorized",
  denied = "denied",
  notDetermined = "notDetermined",
}
