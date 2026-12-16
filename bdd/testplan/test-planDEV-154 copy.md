# Test Plan: DEV-154 - User Story: Register, Login, and Logout

**Objective:** Valida los flujos integrales de registro de usuario, autenticación (con credenciales válidas e inválidas) y finalización de sesión en ParaBank.
**Environment:** https://parasoft.com

---

## Test Cases

### DEV-154_TC_001 - Verify user can register, login, view Accounts Overview, and logout
**Test Case ID:** DEV-154_TC_001  
**Type:** Positive / End-to-End  
**Priority:** High  

**Preconditions:**
- El navegador está abierto en un estado inicial (sin sesión activa).
- Application is accessible at https://parabank.parasoft.com/parabank/register.htm.

**Steps:**
1. Navigate to `https://parabank.parasoft.com/parabank/register.htm`.
2. Rellena el formulario de registro con datos válidos:
   - **First Name:** e.g., `John`
   - **Last Name:** e.g., `Doe`
   - **Address:** e.g., `123 Main St`
   - **City:** e.g., `Beverly Hills`
   - **State:** e.g., `CA`
   - **Zip Code:** e.g., `90210`
   - **Phone #:** e.g., `5551234567`
   - **SSN:** e.g., `123-45-6789`
   - **Username:** unique value (e.g., `john_<timestamp>`)
   - **Password** and **Confirm:** e.g., `Test@1234`
3. Haz clic en el botón **Register** .
4. Verify that registration is successful and a welcome message is displayed (`Welcome <username>` / *"Your account was created successfully. You are now logged in."*).
5. Click the **Log Out** link on the left navigation menu to end the initial session.
6. On the home/login page (`https://parasoft.com`), enter the newly created **Username** and **Password** in the **Customer Login** panel.
7. Click the **Log In** button.
8. Verify that the user is redirected to the **Accounts Overview** page after login.
9. Click the **Log Out** link.
10. Verify that the user returns to the home/login page after logout and the **Customer Login** form is visible.

**Expected Result:**
- **Step 4:** Registration completes successfully and confirms account creation.
- **Step 8:** User is authenticated and redirected to the **Accounts Overview** page displaying their initial account balance.
- **Step 10:** Session ends successfully and the user is returned to the home page.

---

### DEV-154_TC_002 – Verify error message is displayed when invalid credentials are used to login
**Test Case ID:** DEV-154_TC_002  
**Type:** Negative  
**Priority:** High  

**Preconditions:**
- Browser is open in a fresh state.
- Application is accessible at `https://parasoft.com`.

**Steps:**
1. Navigate to `https://parasoft.com`.
2. Locate the **Customer Login** section on the left panel.
3. Enter a non-existent or invalid **Username** (e.g., `invalid_user_999`).
4. Enter an invalid **Password** (e.g., `WrongPass123`).
5. Click the **Log In** button.
6. Observe the system response on the screen.

**Expected Result:**
- **Step 5–6:** Login fails, the user is **not** redirected to **Accounts Overview**, and an error heading/message is displayed: *"Error! The username and password could not be verified."*

---

### DEV-154_TC_003 – Verify validation messages when submitting empty fields on Login and Registration
**Test Case ID:** DEV-154_TC_003  
**Type:** Negative / Field Validation  
**Priority:** Medium  

**Preconditions:**
- Browser is open in a fresh state.
- Application is accessible at `https://parasoft.com`.

**Steps:**
1. Leave the **Username** and **Password** fields blank in the **Customer Login** form and click **Log In**.
2. Verify the validation error message on the login page.
3. Click the **Register** link to navigate to `https://parabank.parasoft.com/parabank/register.htm`.
4. Leave all required registration fields blank and click the **Register** button.
5. Verify the required field validation messages next to each mandatory input.

**Expected Result:**
- **Step 2:** System displays *"Please enter a username and password."*
- **Step 5:** Registration is blocked and inline validation errors appear for every required field (e.g., *"First name is required."*, *"Last name is required."*, *"Username is required."*, etc.).
