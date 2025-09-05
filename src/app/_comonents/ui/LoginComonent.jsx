/* 
OTP LOGIN COMPONENT COMMENTED OUT FOR INTEGRATION WITH EXISTING LOGIN SYSTEM

This entire OTP-based login system has been commented out to allow integration
with an existing login and password system. The original component contained:

1. Email validation with restricted domains
2. OTP generation and sending via email
3. 6-digit OTP input fields
4. OTP verification with JWT token generation
5. Rating system integration

All of this functionality has been replaced with a simplified login component
that bypasses OTP and directly authenticates users for easier integration.

To restore OTP functionality, uncomment the original code and comment out 
the SimpleLogin import below.
*/

// Import the simplified login component that bypasses OTP
import SimpleLogin from "./SimpleLoginComponent";

// Export the simplified login as LoginWithOTP to maintain compatibility
const LoginWithOTP = SimpleLogin;

export default LoginWithOTP;
