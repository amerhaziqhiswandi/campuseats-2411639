# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

- Building a UI imperatively requires you to micromanage every program aspect, while building declaratively only requires you to say what outcome you want and and the system figures out how to achieve it.

2. Why must a component name start with a capital letter?

- This is to differentiate custom components you generate from built-in HTML elements.

3. What does a fragment <>...</> do, and why not just use a <div>?

- a fragment groups multiple elements together without adding extra node, while adding an extra <div> inserts a block-level element which can destructure the DOM in HTML.

4. Name one benefit of splitting the UI into small components.

- It will help with the code's reusability that can save development time and ensures consistency across the UI.


# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

- When I click Place order, handleSubmit in CheckoutForm validates the inputs and invokes handlePlaceOrder inside CartPage. handlePlaceOrder calls placeOrders(user, cart, details) from services/orders.js, which groups the cart items by vendorId and uses writeBatch with batch.set() and serverTimestamp() to write one new document per vendor into the orders collection. Once batch.commit() finishes, CartPage calls clearCart() to empty the local cart and navigate('/orders') to open OrdersPage. On OrdersPage, the useMyOrders hook runs subscribeToMyOrders(user.uid, ...) inside a useEffect, opening a live Firestore onSnapshot listener filtered by where('studentUid', '==', uid). I never call setOrders directly inside CartPage or OrderActions because Firestore acts as the single source of truth; whenever a document is added, updated, or deleted in the cloud, the onSnapshot callback automatically receives the latest snapshot, sorts it newest-first, and updates React state via setOrders(orders).

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

- Making orders a top-level collection instead of nesting orders under vendors/{vendorId}/orders allows a student's OrdersPage to fetch all of their orders across every shop using a single where('studentUid', '==', uid) query, rather than querying every vendor subcollection separately. Similarly, vendors can query their own incoming orders in one place using where('vendorId', '==', id). Copying vendorName along with each item's name and price directly into the order document (denormalization) avoids extra database reads when rendering order history. More importantly, it preserves an accurate historical receipt—if a vendor later renames a dish, updates a price, or removes a menu item, past orders still reflect the exact item names and prices the student actually paid.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

- My personal feature (digit 9: Recently viewed) stores each signed-in student's viewing history in Firestore at the document path recent/{uid}. Inside that document, the items array field holds up to five recently viewed menu item objects (ordered newest-first without duplicates), each storing id, name, price, vendorId, and vendorName. Whenever a user views a vendor's menu, recordRecentlyViewed updates this document using setDoc(ref, { items: updated }, { merge: true }), while subscribeToRecent listens to the document live with onSnapshot so the list stays synced across browser tabs. The line of code in src/services/recent.js that reads this data live is:

    return onSnapshot(doc(db, 'recent', uid), (snap) => { onData(snap.exists() ? snap.data().items ?? [] : []) }, onError)

# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

    match /menu/{itemId} {
        allow read: if true;
        allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
    }

- the first line of the code applies the condition to every single menu item inside a vendor's stall. The next line lets anyone to view the menu and prices including logged out users. Next, the line allow write:, covers creating, updating and deleting of menu items, and it only passes if one of two condition is true, either the user is an admin, or the users' uid is the same as the stalls' owner uid.

2. For users, vendors, menu and orders: who can read and who can write each one according to your rules?

- for users, only the account owner or an admin can read it, while creating a profile is specifically only for the owner. For vendors, anyone can read a stall if it is approved and creating a vendor is allowed for admins or signed-in users applying. Updates are limited to admins or the owner and only admins can delete stalls. For menu, everyone can read items publicly, whereas only admins or the owner of the stalls can write items. Finally, for orders, only the student who placed the order, the vendor who owns the stall, or an admin can read it. Creating an order is restricted to a signed-in student and the stall's owner. 

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

- Hiding vendor buttons and wrapping pages in RoleRoute only changes what React renders in the browser, which improves the user interface but does not provide real security. Because this project is a client-side web app, any user can open their browser's developer tools, access the console, and call Firestore functions like updateDoc directly to change a menu item's price or promote their own role to admin. Even if the /dashboard link is hidden from students, the Firebase project configuration is public in the frontend code, so attackers do not need the UI at all to send write requests.

# Week 8 reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

- First, validation.test.js tests the pure validateCheckout function to ensure it accepts valid orders, flags all missing fields, and rejects pickup times outside the 07:00–22:00 window.This catches broken form validation rules or typos in time comparisons before users can place invalid orders. Second, MenuItemCard.test.jsx checks that a menu card renders the item name and price formatted to two decimal places, calls onAdd when "Add to cart" is clicked, and disables the button when sold out. This catches display formatting bugs, broken click handlers, and accidentally allowing orders for unavailable items. Third, ProtectedRoute.test.jsx mocks useAuth to verify that guests are redirected to /login while signed-in users can view /orders, which catches authentication guard regressions that could leak protected routes. Finally, features.test.js tests my pure addRecentlyViewed helper to confirm it places the newest item first, deduplicates existing items, and caps the list at five entries—this catches duplicate UI entries or unbounded array growth.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

- To deploy CampusEats, I ran firebase login and firebase init hosting, selected my existing campuseats-2411639 project, set dist as the public directory, enabled single-page app rewrites, and added "firestore": { "rules": "firestore.rules" } to firebase.json. I then added "deploy": "npm run build && firebase deploy" to package.json and ran npm run deploy, which uploaded both the Vite production bundle and my Firestore rules to my live URL at [https://campuseats-2411639.web.app]. One problem I hit during Week 8 was that when I tried to run the React DevTools Profiler to record re-renders, the Profiler tab did not appear in VS Code's built-in DevTools browser. I fixed this by switching to Google Chrome, installing the official React Developer Tools extension, and reloading localhost:5173 so the extension could inject and capture the flamegraph properly. I also ran npm run build afterward to confirm that DashboardPage, AdminPage, and SeedPage were split into separate lazy-loaded chunks.

3. One decision from Weeks 5–8 you would make differently now, and why.

- One decision from Weeks 5–8 that I would make differently now is passing inline arrow functions from MenuList into MenuItemCard instead of passing the stable addToCart reference directly from the start. When I profiled the "Add to cart" click in React DevTools even after wrapping MenuItemCard in memo and CartProvider callbacks in useCallback, MenuList and its child cards still re-rendered together because the parent was recreating props/triggering updates. In a future project, I would separate pure presentational list items from context consumers earlier and design callbacks to accept the item ID or object cleanly from the start, so memo actually prevents unnecessary re-renders without needing a refactor later. I would also extract pure logic like validateCheckout and addRecentlyViewed into dedicated helper files from the beginning, because isolating them from React and Firebase made writing Vitest unit tests much faster and cleaner.