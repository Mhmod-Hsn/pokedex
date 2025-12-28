# Pokedex App

A beautiful and modern Pokedex application built with React Native, Expo, and TypeScript. Browse Pokemon, view details, and explore stats in a clean user interface.

## Gallery

<div style="display: flex; flex-direction: row; gap: 10px;">
  <img src="./screenshots/preview-1.png" width="300" alt="App Preview 1">
  <img src="./screenshots/preview-2.png" width="300" alt="App Preview 2">
</div>

## Features

- **Pokemon List**: Browse a comprehensive list of Pokemon.
- **Detailed View**: View stats, abilities, physical attributes, and types.
- **Modern UI**: Clean, responsive design with smooth interactions.
- **Search**: (If applicable, or "Easy Navigation")

## Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) & [Expo](https://expo.dev/)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Structured components with React Native Styles
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js installed
- pnpm installed (`npm install -g pnpm`)
- iOS Simulator (Mac) or Android Emulator setup

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd pokedex
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run the application:
   ```bash
   pnpm start
   ```

### Running on Devices

- **iOS**: `pnpm ios`
- **Android**: `pnpm android`
- **Web**: `pnpm web`

## Project Structure

- `app/`: Expo Router pages and layouts
- `components/`: Reusable UI components
- `services/`: API integration (Pokemon API)
- `types.ts`: TypeScript definitions
- `screenshots/`: App previews

## License

MIT
