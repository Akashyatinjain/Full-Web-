// Soch le Express app ek highway hai.
// Aur middleware kya hai? ➡️ Checkpost jaise hai!

// Har request highway pe jaate waqt, middleware pe rukta hai.
// Middleware check karta hai:

// ID hai ya nahi?

// Luggage mein kuch galat to nahi?

// Log in kiya hai ya nahi?

// Fir bolta hai: "OK, tu jaa aage 🚦"

// ✅ Middleware ka kaam:
// Request ko check karna

// Response ko modify karna

// Agla middleware ya route pe bhejna


// 🔥 Types of Middleware

// Type	Use	Desi Example
// Built-in           	|   express.json()	                | JSON data read karne ke liye
// Application-level    |  app.use()	                    | Har request ke liye kaam karta hai
// Router-level	        |  router.use()                     | Ek route group pe lagta hai
// Error-handling	    |  function (err, req, res, next)  	| Jab koi galti ho jaaye
// Third-party	        |  morgan, cors, body-parser        | Ready-made middleware