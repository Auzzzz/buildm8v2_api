import express from "express";
import routes from "./routes";
import cors from "cors";
import { specs, swaggerUi } from "./config/swagger";
require("dotenv").config();


const app = express();

const port = process.env.PORT ;

// let corsOptions = {
//     origin: "*"
// }

let corsOptions = {
    origin: [
        "http://localhost:3000",     // Next.js dev server
        "http://localhost:3001",     // Alternative local port
        /^http:\/\/192\.168\.\d+\.\d+:\d+$/,  // Any local network IP with any port
        /^http:\/\/10\.\d+\.\d+\.\d+:\d+$/,   // 10.x.x.x network range
        /^http:\/\/172\.(1[6-9]|2\d|3[01])\.\d+\.\d+:\d+$/, // 172.16-31.x.x range
    ],
    credentials: true,               // Allow cookies/auth headers
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}


app.use(cors(corsOptions));

// Request logging middleware
app.use((req, res, next) => {
    const clientIp = req.ip || 
                    req.connection?.remoteAddress || 
                    req.socket?.remoteAddress ||
                    req.headers['x-forwarded-for'] ||
                    req.headers['x-real-ip'];
    
    console.log('\n=== Incoming Request ===');
    console.log(`Method: ${req.method}`);
    console.log(`URL: ${req.url}`);
    console.log(`Client IP: ${clientIp}`);
    console.log(`Origin: ${req.headers.origin || 'No Origin header'}`);
    console.log(`User-Agent: ${req.headers['user-agent'] || 'No User-Agent'}`);
    console.log(`Referer: ${req.headers.referer || 'No Referer'}`);
    console.log('All Headers:', JSON.stringify(req.headers, null, 2));
    console.log('========================\n');
    
    next();
});

// app.use(cors());
app.use(express.json());
app.use(express.raw({ type: "application/vnd.custom-type" }));
app.use(express.text({ type: "text/html" }));

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'BuildM8 API Documentation'
}));

app.use(routes)


app.get("/", (req, res) => {
    res.send({ message: "Welcome to the API" });
});

app.listen(Number(port), "0.0.0.0", () => {
    console.log(`Example app listening at http://localhost:${port}`);
});

app.post("/webhook", (req, res) => {
    console.log("Webhook endpoint hit");
  console.log("Received webhook:", req.body);
    res.status(200).send("Webhook received");
});