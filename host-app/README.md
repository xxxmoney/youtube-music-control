# Host App

- App in browser YouTube Music playback and remote control (API/UI)

## Getting Started

- TODO

## Project

- Uses [Expo Go](https://docs.expo.dev/get-started/set-up-your-environment/?platform=android&device=physical&mode=expo-go) for development
- Uses React Native for UI [components](https://reactnative.dev/docs/intro-react-native-components)
  - More [components](https://reactnative.dev/docs/components-and-apis)
- Uses [Biome](https://biomejs.dev/) fot linting
- Uses WebView for embedding YouTube Music in the app
  - [react-native-webview](https://docs.expo.dev/versions/latest/sdk/webview/)

## App <-> WebView
- [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) is used to communicate from WebView
  - In WebApp script calls `window.ReactNativeWebView.postMessage(message)`
  - In App listens to `onMessage` event of WebView
  - [Inspiration](https://stackoverflow.com/questions/53560744/javascript-console-log-in-a-react-native-webview)
- `onMessage` handler on WebView is used to receive messages from WebView - fired by `postMessage
- Script injection to WebView
  - To make it easier to write, scripts are written in `web-view-scripts/scripts/*.js`
  - So they can be used, `web-view-scripts/generate.mjs` generates `web-view-scripts/generated/*.ts`
  - Generated .ts file export scripts as strings - they can be used in `injectJavaScript` method
  - `web-view-scripts/scripts/*.js` is being watched so any change is applied to the `web-view-scripts/generated/*.ts` files

## Dependencies
- For Expo Go development (ie to work in the mobile view)
  - `npx expo install [PACKAGE_NAME]` 
- Just for the project (ie linting, etc)
  - `npm install [PACKAGE_NAME]`

