# BankPick - Financial Management Mobile App (React Native + TypeScript)

Mobile banking and personal finance management application built with **React Native (Expo)** and **TypeScript**, inspired by the BankPick Financial Management UI kit.

## Project Structure

```text
├── data/
│   ├── cards.ts              # Bank cards mock data & formatting helpers
│   ├── profile.ts            # User profile & quick transfer contacts
│   └── transactions.ts       # Income/expense transactions & categories
├── navigation/
│   └── AppNavigator.tsx      # Bottom Tabs & Stack Navigation setup
├── screens/
│   ├── AddCardScreen.tsx
│   ├── AllCardsScreen.tsx
│   ├── CategoryChartScreen.tsx
│   ├── EditProfileScreen.tsx
│   ├── HomeScreen.tsx
│   ├── LanguageScreen.tsx
│   ├── MyCardsScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── RequestMoneyScreen.tsx
│   ├── SearchScreen.tsx
│   ├── SendMoneyScreen.tsx
│   ├── SettingsScreen.tsx
│   ├── StatisticsScreen.tsx
│   └── TransactionsScreen.tsx
├── theme/
│   ├── colors.ts             # Light & Dark mode color palettes
│   └── ThemeContext.tsx      # Global state (Theme, Cards, Transactions, Profile, Language)
├── App.tsx                   # App entry point
└── package.json
```

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start Expo development server:
   ```bash
   npx expo start
   ```
3. Scan the QR code using **Expo Go** on Android/iOS or press `a` / `i` to run on an emulator.

## Currency API (added)

- Public GET endpoint: `https://open.er-api.com/v6/latest/USD` (no API key).
- `services/exchangeRateApi.ts`: fetch, HTTP/JSON validation, 10-second timeout.
- `theme/ThemeContext.tsx`: loads rates at startup, refreshes on request, shares conversion rates with all screens using `formatMoney`.
- `screens/SettingsScreen.tsx`: shows API status, USD/KZT/EUR rates, provider update date (when available), and a refresh button.
- If the network fails, the app keeps the last rates received during the session or uses explicitly labeled demo rates. Rates are not tick-by-tick market quotes.
- All card balances and transaction input amounts are stored/entered in USD; selecting KZT or EUR changes the display only. No personal or card data is sent to the API. No real banking transactions are performed.
- To demonstrate: `npm install`, `npx expo start`, open Settings, check Exchange Rates (API), tap refresh, then choose KZT/EUR and return to Home. A working internet connection is required for live API responses.

Rates By [ExchangeRate-API](https://www.exchangerate-api.com).
