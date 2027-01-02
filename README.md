# Metro Yatri

A plain React Native app (no Expo) for planning metro trips across Indian cities, with a mock ticket flow designed so a real booking API can replace it later.

> Tickets in this app are demos. They are not valid for travel. This project is not affiliated with any metro operator.

## Working now

- Delhi Red, Yellow, Blue and Violet lines, including the Vaishali branch: 152 stations, with changes at Kashmere Gate, Rajiv Chowk, Mandi House, Central Secretariat and Yamuna Bank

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

Each line in `src/data` records its source URLs and the date it was checked.
