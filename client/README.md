# User Management App

This is a simple User Management application built with React and Vite. It displays user information from the DummyJSON API and allows users to search, refresh, add and delete records. The project was developed as a full-stack assessment.

## Tech Stack

- React
- Vite
- Chakra UI
- Axios
- React Icons

## Features

- Display users in a responsive card layout
- Search users by name, company, role, or country
- Refresh the user list from the API
- Add a new user using a modal form
- Delete a user with a confirmation dialog
- Loading, empty, and error states

> **Note:** Adding and deleting users only updates the local state. Refreshing the page loads the original data from the API.

## Project Structure

```
src/
├── api/
├── components/
├── hooks/
├── utils/
├── App.jsx
└── main.jsx
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

## Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Design Decisions

- React Hooks are used for state management.
- Chakra UI is used to build a responsive and consistent interface.
- User search is performed on the client side.
- The Add User form includes basic validation.
- Delete action requires confirmation before removing a user.
- API data is normalized before being displayed in the UI.

## Future Improvements

- Server-side CRUD operations
- Pagination
- Local storage support
- Unit tests
- Authentication

## Author

**Sujitha Kumaran**

GitHub: https://github.com/sujithakumarann

LinkedIn: https://www.linkedin.com/in/sujithakumaran