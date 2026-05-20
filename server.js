const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "9701595269HJ",
    database: "ticket_app"
});

db.connect((err) => {
    if (err) {
        console.log("DB Error:", err);
    } else {
        console.log("MySQL Connected");
    }
});


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "harshavardhandurgala20@gmail.com",
        pass: "wdmn dspk ceil jtbr"
    },
    tls: {
        rejectUnauthorized: false
    }
});


app.post("/book", (req, res) => {
    const { name, email, department, event, tickets } = req.body;

    const sql = `
        INSERT INTO bookings 
        (name, email, department, event_name, tickets) 
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, email, department, event, tickets], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({ error: "Database error" });
        }

        const mailOptions = {
            from: "harshavardhandurgala20@gmail.com",
            to: email,
            subject: "🎉 Event Registration Successful",
            text: `Hello ${name},

You have successfully registered for ${event}.

Department: ${department}
Tickets: ${tickets}

Thank you for booking!
`
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("Email Error:", error);
            } else {
                console.log("Email Sent:", info.response);
            }
        });

        res.json({ message: "Booking saved & email sent" });
    });
});


app.get("/bookings", (req, res) => {
    db.query("SELECT * FROM bookings", (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: "Fetch error" });
        }
        res.json(result);
    });
});



app.listen(5000, () => {
    console.log("Server running on port 5000");
});