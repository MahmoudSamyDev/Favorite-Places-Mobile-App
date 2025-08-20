/**
 * @fileoverview Redux Store Configuration
 * @description Redux Toolkit store setup for state management in the
 * Favourite Places application. Currently configured but not actively used.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

import { configureStore } from "@reduxjs/toolkit";
import exampleReducer from "./exampleSlice";

/**
 * Redux Store Configuration
 *
 * Configures the Redux store using Redux Toolkit's configureStore function.
 * Currently includes an example reducer but is not actively used in the application.
 * The store is set up with default middleware including Redux DevTools support.
 *
 * Features:
 * - Redux DevTools enabled by default
 * - Immutability checks enabled
 * - Serializable state checks enabled
 * - Thunk middleware included by default
 *
 * @constant {Store} store
 *
 * @example
 * // Using the store in a React component (when Provider is set up)
 * import { useSelector, useDispatch } from 'react-redux';
 *
 * function MyComponent() {
 *   const exampleData = useSelector(state => state.example);
 *   const dispatch = useDispatch();
 *   // ...
 * }
 *
 * @example
 * // Wrapping app with Provider (not currently implemented)
 * import { Provider } from 'react-redux';
 * import store from './store/redux/store';
 *
 * function App() {
 *   return (
 *     <Provider store={store}>
 *       <YourAppComponent />
 *     </Provider>
 *   );
 * }
 */
const store = configureStore({
  reducer: {
    example: exampleReducer,
    // TODO: Add actual reducers for places management
    // places: placesReducer,
    // user: userReducer,
    // settings: settingsReducer,
  },
  // Middleware and devTools are enabled by default in Redux Toolkit
  // This includes:
  // - redux-thunk for async actions
  // - Immutability check middleware
  // - Serializable state invariant middleware
  // - Redux DevTools Extension support
});

export default store;
