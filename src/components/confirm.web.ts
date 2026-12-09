// Alert.alert has no buttons on react-native-web, so the browser's own dialog is used.
export function confirm(message: string, _confirmLabel: string, _cancelLabel: string): Promise<boolean> {
  return Promise.resolve(window.confirm(message));
}
