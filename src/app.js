// 1. Code Smell: Unused variables
const secret_key = "12345-FIXME"; 

function login(user, password) {
    // 2. Vulnerability: Hardcoded Credentials
    // 3. Bug: Using '==' instead of '===' (Type Coercion)
    if (user == "admin" && password == "p@ssword123") {
        return true;
    }

    // 4. Complexity: Deeply nested 'if' statements (Arrowhead anti-pattern)
    if (user != null) {
        if (user.length > 0) {
            if (user === "guest") {
                console.log("Guest login");
                // 5. Code Smell: Identical branches
                return false;
            } else {
                console.log("Regular user");
                return false; 
            }
        }
    }

    // 6. Vulnerability: SQL Injection (Simulated)
    // Passing raw user input into a query string
    var query = "SELECT * FROM users WHERE name = '" + user + "';";
    console.log("Executing: " + query);

    // 7. Critical Vulnerability: Arbitrary Code Execution
    // Using eval with user-controlled input is a huge Red Flag
    eval("var internalData = '" + user + "';");

    // 8. Code Smell: Commented out code (Sonar hates this)
    // if (password === "forgot") { return false; }

    // 9. Bug: Reaching unreachable code or redundant returns
    return false;
    console.log("This will never run"); 
}

// 10. Code Smell: Global variable leak (no let/const/var)
testUser = "admin";

login(testUser, "admin");
