const express=require("express");
const cors=require("cors");
const db=require("./db");
const bcrypt = require("bcrypt");   

const app=express();

app.use(cors());
app.use(express.json());

app.post("/register", async (req, res) => {

    const { fullname, email, mobileno, password } = req.body;

    try {


 const checkSql = "SELECT * FROM users WHERE email = ? OR mobile = ?";
db.query(checkSql, [email, mobileno], async (err, result) => {

    if (err) {
        return res.status(500).json({
            message: "Server Error"
        });
    }

    if (result.length > 0) {
        return res.status(400).json({
            message: "User already exists"
        });
    }


        const hashedPassword = await bcrypt.hash(password, 10);

      const sql =
"INSERT INTO users(fullname,email,mobile,password) VALUES(?,?,?,?)";

        db.query(
            sql,
           [fullname, email, mobileno, hashedPassword],
            (err, result) => {

                if (err) {

                    return res.status(400).json({
                        message: "User already exists"
                    });

                }

                res.status(200).json({
                    message: "Registration Successful"
                });

            }
        );

   
    });
 }
    catch (error) {

    console.log(error);

    res.status(500).json({
        message: error.message
    });

}

    });

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=?";

    db.query(sql, [email], async (err, result) => {

        if (err) {

            return res.status(500).json({
                message: "Server Error"
            });

        }

        if (result.length === 0) {

            return res.status(400).json({
                message: "Email doesn't exists ,register first!!"
            });

        }

        const user = result[0];

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {

            return res.status(400).json({
                message: "Invalid Password"
            });

        }

        res.status(200).json({

            message: "Login Successful",

            user: {

                id: user.id,
                fullname: user.fullname,
                email: user.email

            }

        });

    });

});

app.listen(5000,()=>{
console.log("Server running on port 5000");
});