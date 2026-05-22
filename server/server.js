require("dotenv").config();

const express =
  require("express");

const cors =
  require("cors");

const http =
  require("http");

const {

  Server

} = require("socket.io");


// DB

const connectDB =
  require("./config/db");


// ROUTES

const authRoutes =
  require("./routes/authRoutes");

const parkingRoutes =
  require("./routes/parkingRoutes");

const slotRoutes =
  require("./routes/slotRoutes");

const bookingRoutes =
  require("./routes/bookingRoutes");

const adminRoutes =
  require("./routes/adminRoutes");


// APP

const app = express();


// DB CONNECT

connectDB();


// MIDDLEWARE

app.use(cors());

app.use(express.json());


// SERVER

const server =
  http.createServer(app);


// SOCKET

const io = new Server(server, {

  cors: {

    origin: "*"
  }
});


// SOCKET MIDDLEWARE

app.use((req, res, next) => {

  req.io = io;

  next();
});


// API ROUTES

app.use(

  "/api/auth",

  authRoutes
);

app.use(

  "/api/parking",

  parkingRoutes
);

app.use(

  "/api/slots",

  slotRoutes
);

app.use(

  "/api/bookings",

  bookingRoutes
);

app.use(

  "/api/admin",

  adminRoutes
);


// SOCKET CONNECT

io.on(

  "connection",

  (socket) => {

    console.log(

      "Socket Connected"
    );
  }
);


// TEST ROUTE

app.get("/", (req, res) => {

  res.send(

    "Smart Parking API Running"
  );
});


// START SERVER

server.listen(

  process.env.PORT,

  () => {

    console.log(

      `Server Running On Port ${process.env.PORT}`
    );
  }
);