#Event Registration System API

A backend Event Registration System built with **Node.js, Express.js, and MongoDB**, allowing users to browse events, register for them, and manage their registrations, while event organizers can manage events and view registrations.

##Features

###User Features

* View all available events
* View details of a single event
* Register for an event
* View personal registrations
* Cancel or update registration status (attending / not attending)

###Organizer / Admin Features

* Create new events
* Update event details
* Delete events
* View all registrations for events they created
* Delete registrations for their events (ownership-based access control)



##Tech Stack

* Node.js
* Express.js
* MongoDB & Mongoose
* JWT Authentication
* Role-Based Access Control (User & Admin)

---

##Project Structure

```
project-root/
│
├── Database/
│   ├── database.js
│
├── Models/
│   ├── user.js
│   ├── event.js
│   └── registration.js
│
├── Routes/
│   ├── auth-routes.js
│   ├── event-routes.js
│   └── register-routes.js
│
├── controllers/
│   ├── auth-controller.js
│   ├── event-controller.js
│   └── register-Controller.js
│
├── Middleware/
│   ├── adim-middleware.js
│   ├── auth-middleware.js
│   └── user-middleware.js
│
├── server.js
└── README.md
```



##API Endpoints

###Auth


POST /auth/register
POST /auth/login
```


###Events

```
POST   /events/create          (Admin only)
GET    /events/get             (Public)
GET    /events/get/:id         (Public)
PATCH  /events/update/:id      (Admin only)
DELETE /events/delete/:id      (Admin only)
```


###Registrations

```
GET    /registrations/get                  (Admin - all registrations for owned events)
GET    /registrations/getUser              (User - own registrations)
POST   /registrations/register/:eventId   (User)
PATCH  /registrations/update/:id/status           (User - update attendance status)
DELETE /registrations/delete/:id           (Admin - only event owner)
```


##Authorization Rules

* Users can only access their own registrations
* Admins can only manage registrations for events they created
* Middleware ensures role-based access control:

  * `isUser`
  * `isAdminUser`

---

#Key Logic Highlights

*Prevents duplicate registrations
*Enforces ownership checks for admin actions
*Supports registration status updates (attending / not attending)
*Clean separation of user vs admin responsibilities


##Setup Instructions

```bash
# Clone repository
git clone <your-repo-link>

# Install dependencies
npm install

# Start server
npm start
```


##Future Improvements

*Pagination for event listings
*Email notifications for registrations
*Event capacity limits
*QR code-based check-in system
*Frontend dashboard integration


##Author

Built as part of backend development internship project focused on REST API design, authentication, and role-based access control.
