# Host App

- App in browser YouTube Music playback and remote control (API/UI)

## Getting Started

- TODO

## Project

- Uses [Expo Go](https://docs.expo.dev/get-started/set-up-your-environment/?platform=android&device=physical&mode=expo-go) for development
  - With [EAS Build](https://docs.expo.dev/build/introduction/) for building native part for the app [onboarding](https://expo.dev/onboarding)
  - Through [Expo Dev Client](https://docs.expo.dev/versions/latest/sdk/dev-client/)
- Uses React Native for UI [components](https://reactnative.dev/docs/intro-react-native-components)
  - More [components](https://reactnative.dev/docs/components-and-apis)
- Uses [Biome](https://biomejs.dev/) fot linting
- Uses WebView for embedding YouTube Music in the app
  - [react-native-webview](https://docs.expo.dev/versions/latest/sdk/webview/)

## Dependencies

- For Expo development (ie to work in the mobile view)
  - `npx expo install [PACKAGE_NAME]`
- Just for the project (ie linting, etc)
  - `npm install [PACKAGE_NAME]`

## Native code vs App code

- Native code
  - Needed on top of App code - like having an http server, etc
  - Requires building with [EAS Build](https://docs.expo.dev/build/introduction/)
    - Was configured with `npx eas-cli@latest init --id [PROJECT-GUID]`
  - Along with [Expo Dev Client](https://docs.expo.dev/versions/latest/sdk/dev-client/)
    - Was configured with `npx eas-cli build:configure`
- App code
  - The app itself written in React Native
  - Can be run in Expo Dev - with the app built using EAS Build

## App <-> WebView

- TLDR
  - [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) is used to communicate from WebView
    - In WebApp script calls `window.ReactNativeWebView.postMessage(message)`
    - In App listens to `onMessage` event of WebView
    - [Inspiration](https://stackoverflow.com/questions/53560744/javascript-console-log-in-a-react-native-webview)
- `./web-view/messaging` - App handles messages
  - `bridge.ts` - holds registered WebView ref
  - `receivers` - receives messages from WebView
  - `senders` - sends messages to WebView
- `web-view/scripts` - WebView scripts handles messages
  - `generated` - generated script for WebView
    - from `generate.mjs`
      - Generates script as string that is used as export in `generated/script.ts`
      - Which is then injected into WebView via `injectedJavaScript` prop
  - `src` - source scripts for WebView
    - `index.ts` - main entry point
    - `receivers` - receives messages from App
    - `senders` - sends messages to App

## Server

- Uses [React Native HTTP Server](https://github.com/iwater/react-native-nitro-http-server) to expose [endpoints](./server/handlers.ts)
  - To control the app
  - To get the client app (TBD)
