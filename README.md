# Clapp

A modern, open-source messenger built for Gen Z. Secure, minimal, fast. Clapp focuses on anonymous chats, seamless onboarding, and a clean, Figma-accurate mobile experience built with Expo.

Clapp is currently under active development.

## Official Page

Clapp exists publicly only on LinkedIn:
[https://www.linkedin.com/company/clappchat](https://www.linkedin.com/company/clappchat)

## Vision

Clapp aims to become the next-gen anonymous messenger where users can chat, discover, and participate in an economy-driven interaction layer. The app is private by design, mobile-first, and optimized for fast onboarding and engagement.

## Tech Stack

**Mobile App**

* Expo (React Native)
* Expo Router (file-based navigation)
* TypeScript
* Expo Linear Gradient, Blur, Notifications
* React Native Safe Area Context

**Backend (Coming Soon)**

* Node.js + TypeScript
* PostgreSQL
* WebSockets
* Authentication + anonymous identity

## Repository Structure (Current)

```
/app                # Expo mobile app
/app/onboarding     # Onboarding screens
/app/_layout.tsx    # Expo Router layout

/server             # (Placeholder for backend service)
/docs               # Documentation
```

## Installation & Setup

### 1. Install dependencies

```
npm install
```

### 2. Start the Expo development server

```
npx expo start
```

### 3. Run the app

iOS Simulator, Android Emulator, or a physical device via Expo Go.

## Features (Current Phase)

* Figma-level onboarding screens
* Anonymous user flow preparation
* Gender selection
* iOS notification permission integration
* Birthday picker interface

## Upcoming Features

* Phone number–free authentication
* Anonymous profile system
* Chat engine (WebSocket-based)
* Real-time message delivery
* Wallet & earnings model
* Discovery & matching
* Server deployment setup
* Persistent user state

## Contributing

Clapp is an early‑stage open-source project. We welcome contributions across mobile development, backend architecture, UI/UX, and documentation. To maintain quality and consistency, please follow the detailed workflow below.

### Contribution Areas

You may contribute to any of the following domains:

**Mobile App (Expo + React Native)**

* Onboarding improvements
* UI components following Figma specs
* Navigation structure (Expo Router)
* Performance optimizations
* Permissions & native module integrations

**Backend (upcoming)**

* Service architecture (Node.js + TypeScript)
* Database design (PostgreSQL)
* WebSocket messaging layer
* Authentication & anonymity logic
* API documentation

**Design & Product**

* Figma updates
* UX flow enhancements
* Motion design
* Component guidelines

**Documentation**

* Setup improvements
* Architecture diagrams
* Feature specs
* Developer guides

### Development Workflow

Follow the steps below to contribute effectively.

#### 1. Fork the Repository

Create your own fork of the repository and clone it locally:

```
git clone https://github.com/<your-username>/Clapp.git
cd Clapp
```

#### 2. Create a Feature Branch

Following the naming conventions:

* `feature/<feature-name>`
* `fix/<bug-name>`
* `docs/<documentation-change>`

Example:

```
git checkout -b feature/birthday-validation
```

#### 3. Install Dependencies

```
npm install
```

#### 4. Run the App in Development Mode

```
npx expo start
```

Ensure your changes work on both iOS and Android simulators when possible.

#### 5. Code Style Guidelines

Follow these internal standards:

* Use **TypeScript** for all new files.
* Follow **React Native best practices** (no inline styles unless necessary).
* Keep components small, modular, and reusable.
* Follow the Figma design exactly for UI elements.
* Commit messages should follow the format:

  * `feat: ...`
  * `fix: ...`
  * `refactor: ...`
  * `docs: ...`

#### 6. Testing

Before submitting a PR, verify:

* UI renders correctly on both platforms.
* No TypeScript errors.
* No ESLint warnings (ESLint config coming soon).
* No console warnings in Expo.

#### 7. Submit a Pull Request

Push your branch:

```
git push origin feature/birthday-validation
```

Then open a Pull Request in the main repo.

Your PR should include:

* A clear description of the change
* Screenshots or screen recordings if UI-related
* Steps to test the change locally
* Any considerations or limitations

### Code Review Process

* Maintainers review PRs in batches.
* Requested changes must be resolved before merging.
* Large features may require a spec discussion before development.

### Security Practices

* Never commit API keys or secrets.
* Report security issues privately via LinkedIn (Clapp page).

## License

MIT License.

## Contact

Follow the official LinkedIn page for updates:
[https://www.linkedin.com/company/clappchat](https://www.linkedin.com/company/clappchat)
