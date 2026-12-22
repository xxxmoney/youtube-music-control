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

## Communication App <-> WebView
- Uses [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) for communication between the app the WebView
  - In WebApp script calls `window.ReactNativeWebView.postMessage(message)`
  - In App listens to `onMessage` event of WebView
  - [Inspiration](https://stackoverflow.com/questions/53560744/javascript-console-log-in-a-react-native-webview)

## Dependencies
- For Expo Go development (ie to work in the mobile view)
  - `npx expo install [PACKAGE_NAME]` 
- Just for the project (ie linting, etc)
  - `npm install [PACKAGE_NAME]`

