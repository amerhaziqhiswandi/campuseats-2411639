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