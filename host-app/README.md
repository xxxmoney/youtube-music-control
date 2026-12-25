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
  - To make it easier to write, scripts are written in `web-view/scripts/src/*.ts`
    - `web-view/scripts/src/receivers/*.ts` - scripts that receive messages from outside (App)
    - `web-view/scripts/src/senders/*.ts` - scripts that send messages to outside (App)
  - So they can be used, `web-view/generate.mjs` generates bundle raw string script exported in `web-view/scripts/generated/script.ts`
    - Raw string script because that is used in `injectedJavaScript` prop of WebView

## Dependencies

- For Expo Go development (ie to work in the mobile view)
  - `npx expo install [PACKAGE_NAME]`
- Just for the project (ie linting, etc)
  - `npm install [PACKAGE_NAME]`
