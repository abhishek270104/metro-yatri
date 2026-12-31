# Metro Yatri

A plain React Native app (no Expo) for planning metro trips across Indian cities, with a mock ticket flow designed so a real booking API can replace it later.

> Tickets in this app are demos. They are not valid for travel. This project is not affiliated with any metro operator.

## Working now

- Delhi Red and Yellow lines: 65 stations, routes with a change at Kashmere Gate

See [ROADMAP.md](ROADMAP.md) for what comes next.

## Run it

You need the [React Native environment](https://reactnative.dev/docs/set-up-your-environment) set up for Android or iOS.

```sh
npm install
npm start          # Metro, in its own terminal
npm run android
```

For iOS, on a Mac:

```sh
bundle install
cd ios && bundle exec pod install && cd ..
npm run ios
```

Checks:

```sh
npm test
npm run typecheck
npm run lint
```

GitHub Actions runs the type check and tests on every push to `main` and on pull requests.

## City data

Each city file in `src/data` records its source URL and the date it was checked.
