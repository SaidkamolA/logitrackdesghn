# LogiTrack Mobile (Expo)

React Native Expo frontend for LogiTrack logistics marketplace.

## Environment

Create `.env`:

```env
EXPO_PUBLIC_API_URL=http://192.168.0.XXX:8000
EXPO_PUBLIC_WS_URL=ws://192.168.0.XXX:8000
```

Important:
- Do not use `localhost` for Expo Go on a phone.
- Use the LAN IP of the machine running Django.
- Phone and backend machine must be on the same WiFi network.

## Run

```bash
npm install
npx expo start --clear
```

## Navigation And Screens (Full List)

### Root Flow

- `Auth` (when user is not logged in)
- `Supplier` (role: supplier)
- `Buyer` (role: buyer)
- `Driver` (role: driver)
- `Admin` (role: admin)

### Auth Stack

- `Onboarding`
- `Login`
- `Register`

### Supplier Module

Supplier tab screens:
- `SupplierHome`
- `MyListings`
- `OrderRequests`
- `ChatList`
- `Profile`

Supplier stack extra screens:
- `CreateCargo`
- `ChatRoom`

### Buyer Module

Buyer tab screens:
- `Marketplace`
- `MyOrders`
- `TrackingHub`
- `ChatList`
- `Profile`

Buyer stack extra screens:
- `CargoDetail`
- `OrderDetail`
- `OrderTracking`
- `ChatRoom`

### Driver Module

Driver tab screens:
- `DriverHome`
- `AvailableOrders`
- `ActiveDelivery`
- `ChatList`
- `Profile`

Driver stack extra screens:
- `OrderTracking`
- `DeliveryHistory`
- `ChatRoom`

### Admin Module

Admin tab screens:
- `AdminDashboard`
- `Users`
- `LiveMap`
- `AllOrders`
- `Profile`

Admin stack extra screens:
- `DriverApproval`

### Shared Screens

- `ChatList`
- `ChatRoom`
- `Notifications`
- `Profile`

## Key Features By Screen

- `Onboarding`: intro slides
- `Login` / `Register`: JWT auth + profile bootstrapping
- `SupplierHome`: supplier analytics + recent activity
- `CreateCargo`: create cargo listing
- `MyListings`: supplier cargo list + swipe delete
- `OrderRequests`: incoming requests with accept/reject
- `Marketplace`: search/filter/pagination for cargo
- `CargoDetail`: cargo details + place order
- `MyOrders`: buyer order history
- `OrderDetail`: status details and timeline
- `OrderTracking`: live map with WebSocket updates
- `DriverHome`: start shipment for assigned order
- `AvailableOrders`: pending orders list + accept
- `ActiveDelivery`: GPS tracking + complete delivery
- `DeliveryHistory`: delivered driver orders
- `ChatList`: user chat rooms with unread indicators
- `ChatRoom`: message history + live WebSocket chat
- `Notifications`: notifications feed + mark read
- `AdminDashboard`: platform metrics
- `Users`: user moderation
- `DriverApproval`: approve/reject drivers
- `AllOrders`: global orders monitoring
- `LiveMap`: live active shipment markers

