# Roadmap

One small, working step at a time. Tick a step only when tests and the type check pass.

## 1. Delhi
- [x] Red and Yellow lines, fewest-stops route, line changes, first screen
- [x] GitHub Actions: tests and type check
- [x] Blue Line and its Vaishali branch
- [x] Violet Line
- [ ] Pink Line
- [ ] Magenta Line
- [ ] Green Line and its Kirti Nagar branch
- [ ] Grey Line and Airport Express
- [ ] Station search
- [ ] Step-by-step route view with line changes
- [ ] Fewest-changes routing
- [ ] Station distances and fares, including Sunday and holiday fares

## 2. More cities
- [ ] City switcher
- [ ] Kanpur
- [ ] Lucknow
- [ ] Other operational cities, one per step, with source and date

## 3. Mock booking
- [ ] `BookingProvider` interface: quote, book, getTicket, cancel
- [ ] Mock provider with failures and delays
- [ ] Booking flow: passengers, review, demo payment
- [ ] Demo QR ticket with a visible "Not valid for travel" label
- [ ] Offline ticket storage
- [ ] ONDC notes: map the provider interface to the mobility flow

## 4. Quality
- [ ] Hindi and English
- [ ] Screen reader and large text pass
- [ ] List and startup profiling
