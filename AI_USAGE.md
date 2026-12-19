# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None

## Week 2
- Tool(s): None

## Week 3
- Tool(s):
    - Javascript to JSON Migration :
        ~ Converted hardcoded JavaScript vendor and menu data (vendors.js) into compliant JSON syntax for public/api/vendors.json

    - Ask how to manage selectedVendorID:
        ~ Updated App.jsx to manage selectedVendorId, derive selectedVendor safely, and resolve rendering errors before data is loaded.

    - Implementing AbortController and Error/Loading States:
        ~ Integrated native browser AbortController into useEffect with cleanup via controller.abort()
        ~ Handled AbortError suppression in the catch block.
        ~ Resolved the React Compiler/strict lint error ("Calling setState synchronously within an effect can trigger cascading renders")

    - Cart Component & State Handlers:
        ~ Built the parent state handlers in App.jsx: handleRemove, handleChangeQty, and handleAddToCart.
        ~ Implemented handlePlaceOrder to calculate total prices using .reduce(), generate estimated pickup times, mahallah must be selected, reset the cart, show errors, and toggle order completion views.
        ~ Resolved double-rendering and undefined property crashes.

    - Recently Viewed Feature:
        ~ Created state and handler logic to track viewed menu items with deduplication, newest-first ordering, a 5-item cap, and a clear button.
        ~ Built and placed the RecentlyViewed component directly above the footer.

## Week 4
- Tool(s):
    - Debugging Component Props (VendorPage.jsx):
        ~ Shared VendorPage.jsx code to resolve a menu rendering/blank screen runtime issue (diagnosing the menu={vendor.menu} vs items prop mismatch).

    - CSS Link Styling:
        ~ Ask for assistance on how to remove a blue hyperlink effect on the font and logo.

    - Implementing Personal Feature:
        ~ Shared personal feature requirement screenshot to inquire on how to solve the task given

    - React Compiler / Memoization Warning:
        ~ Shared a compiler message: "Compilation Skipped: Existing memoization could not be preserved..." regarding useMemo dependency arrays.

    - Debugging 404 Blank Screen:
        ~ Troubleshooting why typing an invalid URL like /vendor/test produced a white screen instead of the not-found message

    - UI Visibility Debugging (RecentlyViewed):
        ~ Diagnosing why the recently viewed shelf stopped rendering on the homepage

    - Runtime Error in RecentlyViewed:
        ~ Shared console error: "Uncaught TypeError: Cannot read properties of undefined (reading 'length') at RecentlyViewed.jsx:4".

    - Component State Management (RecentlyViewed.jsx):
        ~ Fix prop defaulting and resolve why it wasn't displaying on HomePage after the crash was fixed.

    - ESLint & Hook Dependencies in VendorPage.jsx:
        ~ Shared linter warnings: 'setRecentItems' is not defined and unnecessary dependency: 'setRecentItems'.
        ~ Shared TypeScript/ESLint warning: 'recentItems' is declared but its value is never read in VendorPage.jsx.

    - Recently Viewed Order & Interaction Logic:
        ~ Ensuring re-viewed/re-clicked items jump to index 0
        ~ Resolving why clicking "Add" inside the recently viewed strip failed to re-order the items

    - Closed Shop error:
        ~ Add a feature where when a shop is closed, the add to cart button will be greyed out and blocked from being able to be added to cart.

## Week 5
- Tool(s):
    - Debugging Hook & Logic Errors in RecentlyViewed.jsx:
        ~Identified missing useLocalStorage import, a React Rules of Hooks violation and mismatched prop vs. local state iteration.

    - Troubleshooting Missing RegisterPage.jsx Import Error:
        ~Resolved the missing module error by creating src/pages/RegisterPage.jsx with controlled form inputs and routing.

    - Troubleshooting firebase/auth Resolution Error:
        ~Diagnosed the missing firebase npm package and aligned RegisterPage.jsx parameters with register(name, email, password).

    - Requesting Step-by-Step Guidance for Feature 9 (Recently viewed):
        ~Consolidated the full Feature 9 checklist across HomePage.jsx, VendorPage.jsx

    - Reporting Bug with Item Cap & Cart Item Tracking:
        ~useLocalStorage retaining a stale initial key after Firebase auth loaded
        ~MenuList.jsx not yet wired to record cart additions into ce-recent-<uid>
        
    - Reporting Persistent Stale State Issue Across Pages:
        ~Fixed cross-component stale closures in useLocalStorage.js by reading directly from localStorage.getItem(key) inside setStoredValue so VendorPage and MenuList merge onto the same live list.

## Week 6
- Tool(s):
    - configured the /seed route in src/App.jsx.
        ~ Added the SeedPage import and the development-only route

    - solved Error: Calling setState synchronously within an effect can trigger cascading renders
        ~ Refactored useVendors.js to replace AbortController + fetch() with subscribeToVendors

    - migrated pages from localStorage and static JSON to Firestore:
        ~ updated VendorPage.jsx to use useVendor(id) and recordRecentlyViewed
        ~ removed orders and placeOrder from CartProvider.jsx in favor of clearCart()
        ~ wired CartPage.jsx and CheckoutForm.jsx to batch-write orders via placeOrders with defaultName prefilled
        ~ updated OrdersPage.jsx to display live useMyOrders() updates with <OrderStatus/> and <OrderActions/>

    - solved a Firestore permission error (Missing or insufficient permissions):
        ~ updated timestamp.date(...) in the Firebase Console Rules tab to a future date. 

## Week 7
- Tool(s):
    - Updated src/context/AuthProvider.jsx for role-based auth:
        ~ Added profile state, derived role, dual-listener useEffect and ensureUserProfile inside register().
    
    - Fixed react-hooks/set-state-in-effect ESLint error in useSubscription.js:
        ~ Removed the synchronous setLoading(true) call inside useEffect and reset errors inside the snapshot callback.

    - Updated ownerUid in Firestore Database (not api/vendors.json):
        ~ Confirmed edits belong directly in the Firebase Console because seedDemoData resets ownerUid to null and the live app reads from Firestore.

    - Verified vendor ownerUid and user role in Firestore:
        ~ Confirmed approved: true, ownerUid matching the vendor account's document ID, and role: "vendor" on that user document.

    - Verified Firestore rules version:
        ~ Confirmed rules_version = '2'; is correct and matches both the lab sheet and current Firestore syntax.

## Week 8
- Tool(s):
    - Locating the React DevTools Profiler (VS Code DevTools):
        ~ Installed the official React Developer Tools extension in Google Chrome after noting it was missing in VS Code's built-in DevTools.
        ~ Captured baseline and "after" Profiler flamegraphs

    - Wrapping CartProvider.jsx with useCallback and useMemo:
        ~ wrapped CartProvider.jsx callbacks in useCallback and its context value in useMemo

    - Configuring React.lazy Code Splitting in App.jsx:
        ~ Verified via npm run build that all three lazy pages split into separate JS chunks

    - Refactoring CheckoutForm.jsx to Use validateCheckout:
        ~ Refactored CheckoutForm.jsx to import validateCheckout from ../validation.js, and wrote unit tests for addRecentlyViewed

    - Automated Testing:
        ~ Installed Vitest, jsdom, and React Testing Library, and added test and test:run scripts to package.json
        ~ Ran npm run test:run and confirmed 4 test files / 10 tests passing.

    - Firebase Hosting Deployment:
        ~ Verified firebase.json rewrites and added the "firestore": { "rules": "firestore.rules" } block, added the "deploy" script to package.json, and deployed the live app to [https://campuseats-2411639.web.app]