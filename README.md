# React Native Task Manager

A simple Task Manager app built with React Native and Expo for the Chapter One tech screen.

## Features

- Add a task with a short description.
- Mark a task as complete or incomplete.
- Delete a task.
- View all tasks in a single list with clear complete/incomplete styling.
- Receive interaction feedback through press states and validation alerts.

## Tech Stack

- Expo: project scaffolding and development tooling.
- React Native: mobile UI components and interactions.
- TypeScript: type-safe component props and task model.

## Project Structure

- `App.tsx`: screen layout and component composition.
- `src/types/index.ts`: task interface.
- `src/hooks/useTaskManager.ts`: local state and immutable task actions.
- `src/components/TaskInput.tsx`: input and add-task interaction.
- `src/components/TaskList.tsx`: task list and empty state.
- `src/components/TaskItem.tsx`: single task row with complete/delete actions.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start Expo:

```bash
npm start
```

3. Run on a target:

- Press `a` for Android emulator.
- Press `i` for iOS simulator (macOS only).
- Press `w` for web.
- Or scan the QR code with Expo Go on a physical device.

## Special Notes

- State is managed with local React component state only.
- No external storage or backend is used, so tasks reset when the app restarts.

## Submission Checklist

- App supports add, complete, delete, and list features.
- UI clearly distinguishes completed tasks.
- Empty input is rejected with user feedback.
- Code is organized into small, focused components.
- README includes setup, run instructions, features, and libraries used.
