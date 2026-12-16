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
4. Verifica que el registro se haya realizado correctamente y que se muestre un mensaje de bienvenida (`Welcome <username>` 
/ *"Your account was created successfully. You are now logged in."*).
5. Haz clic en el enlace **Log Out** en el menú de navegación de la izquierda para finalizar la sesión inicial.
6. En la página de inicio/inicio de sesión (`https://parasoft.com`), eintroduce el **Username** y el **Password** recien creados en el panel de **Customer Login**.
7. Haz click en el boton **Log In**.
8. Verifica que el usuario sea redirigido a la página de **Resumen de cuentas** tras iniciar sesión.
9. Haz Click en el enlace **Log Out**.
10. Verifica que el usuario regrese a la página de inicio/inicio de sesión tras cerrar la sesión y que el formulario de **Customer Login** esté visible.

**Expected Result:**
- **Step 4:** El registro se completa correctamente y confirma la creación de la cuenta.
- **Step 8:** El usuario es autenticado y redirigido a la página de **Resumen de cuentas**, donde se muestra su saldo inicial.
- **Step 10:** La sesión finaliza correctamente y el usuario regresa a la página de inicio.

---

### DEV-154_TC_002 – Verificar que se muestre un mensaje de error al utilizar credenciales no válidas para iniciar sesión.
**Test Case ID:** DEV-154_TC_002  
**Type:** Negative  
**Priority:** High  

**Preconditions:**
- El navegador está abierta en un estado nuevo.
- Application is accessible at `https://parasoft.com`.

**Steps:**
1. Accede a `https://parasoft.com`.
2. Localiza la sección **Customer Login** (Inicio de sesión para clientes) en el panel izquierdo.
3. Introduce un **Username** inexistente o no válido (por ejemplo, `invalid_user_999`).
4. Introduce una **Password** no válida (por ejemplo, `WrongPass123`).
5. Haz clic en el botón **Log In** (Iniciar sesión).
6. Observa la respuesta del sistema en la pantalla.

**Expected Result:**
- **Pasos 5–6:** El inicio de sesión falla, el usuario **no** es redirigido a la **Vista general de cuentas** y se muestra un encabezado o mensaje de error: *"¡Error! No se pudo verificar el nombre de usuario ni la contraseña."*

---

### DEV-154_TC_003 – Verificar los mensajes de validación al enviar campos vacíos en el inicio de sesión y el registro.
**Test Case ID:** DEV-154_TC_003  
**Type:** Negative / Field Validation  
**Priority:** Medium  

**Preconditions:**
- El navegador está abierto en un estado inicial.
- La aplicación es accesible en `https://parasoft.com`.

**Steps:**
1. Deja en blanco los campos **Username** y **Password** en el formulario de **Customer Login** y haz clic en **Log In**.
2. Verifica el mensaje de error de validación en la página de inicio de sesión.
3. Haz clic en el enlace **Register** para acceder a `https://parabank.parasoft.com/parabank/register.htm`.
4. Deja en blanco todos los campos obligatorios del registro y haz clic en el botón **Register**.
5. Verifica los mensajes de validación de campos obligatorios junto a cada campo de entrada requerido.

**Expected Result:**
- **Step 2:** El sistema muestra el mensaje: *«Por favor, introduzca un username y unpassword.»*
- **Step 5:** El registro queda bloqueado y aparecen errores de validación junto a cada campo obligatorio (p. ej., «El nombre es obligatorio», «Los apellidos son obligatorios», «El nombre de usuario es obligatorio», etc.).
