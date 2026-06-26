

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const fullname = document.getElementById("fullname").value;

        const email = document.getElementById("email").value;

        const mobile = document.getElementById("mobileno").value;

        const password = document.getElementById("password").value;

        const response = await fetch(
            "http://localhost:5000/register",
            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    fullname,

                    email,

                    mobile,

                    password

                })

            }
        );

        const data = await response.json();

        alert(data.message);

        if(response.ok){

            window.location.href="login.html";

        }

    });

}



// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("email").value;

        const password = document.getElementById("password").value;

        const response = await fetch(
            "http://localhost:5000/login",
            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    email,

                    password

                })

            }
        );
 const data = await response.json();
            if (response.ok) {
                alert(data.message);
                window.location.href = "home.html";
            } else {
                alert(data.message);
            }

       
    });

}