# Plan de pruebas: Bill Pay

## Objetivo y alcance

Validar el formulario de pago de facturas de ParaBank: navegación, campos obligatorios, selección de cuenta, envío de pagos y mensajes de validación.

## Precondiciones y datos

- Ejecutar cada escenario con un usuario autenticado y en estado inicial.
- El inicio de sesión es un requisito previo automatizado; no se repiten sus pasos en cada escenario.
- Usar datos de prueba válidos y un beneficiario único por ejecución cuando corresponda.
- Usar una cuenta de origen disponible y confirmar su identificador antes de enviar el pago.
- No reutilizar un pago exitoso para asumir que escenarios posteriores tienen saldo suficiente.

## Background

Given que inicio sesión con un usuario de prueba válido mediante el flujo de login automatizado
And que estoy en el panel de cuentas
And que existe al menos una cuenta disponible para pagar

## Escenarios

### 1. Abrir la sección Bill Pay

Given que he iniciado sesión
When selecciono “Bill Pay” en la navegación
Then se muestra el formulario de pago de facturas
And se muestran los campos del beneficiario, los datos de cuenta, el monto y la cuenta de origen
And se muestra la acción para enviar el pago

### 2. Enviar un pago válido

Given que estoy en el formulario Bill Pay
And que tengo datos válidos para todos los campos
And que “Account #” y “Verify Account #” contienen el mismo número
And que seleccioné una cuenta de origen válida
When ingreso un monto positivo válido
And envío el pago
Then se muestra una confirmación de pago exitoso
And la confirmación identifica al beneficiario y el monto pagado
And no se muestra un error de validación

### 3. Enviar el formulario completamente vacío

Given que estoy en el formulario Bill Pay
When envío el formulario sin completar ningún campo
Then el pago no se procesa
And se muestran errores de validación para los campos obligatorios
And el formulario permanece disponible para corregir los datos

### 4. Validar por separado cada campo obligatorio

Given que estoy en el formulario Bill Pay
And que todos los campos contienen datos válidos
When dejo vacío un campo obligatorio y envío el formulario
Then el pago no se procesa
And se muestra una validación asociada al campo vacío
And los demás datos ingresados se conservan

Examples:
| campo |
| Payee Name |
| Address |
| City |
| State |
| Zip Code |
| Phone # |
| Account # |
| Verify Account # |
| Amount |

### 5. Rechazar números de cuenta que no coinciden

Given que estoy en el formulario Bill Pay
And que todos los campos contienen datos válidos
When ingreso valores distintos en “Account #” y “Verify Account #”
And envío el formulario
Then el pago no se procesa
And se informa que los números de cuenta no coinciden
And se permite corregir el valor de verificación

### 6. Rechazar un monto no numérico o con formato inválido

Given que estoy en el formulario Bill Pay
And que todos los demás campos contienen datos válidos
When ingreso texto o un formato numérico inválido como monto
And envío el formulario
Then el pago no se procesa
And se muestra una validación para el monto

### 7. Corregir datos tras una validación fallida

Given que estoy en el formulario Bill Pay
And que el formulario muestra errores por datos inválidos
When corrijo los campos señalados con valores válidos
And vuelvo a enviar el pago
Then se procesa el pago una sola vez
And se muestra la confirmación de éxito
And no permanecen errores de validación que ya se hayan corregido

## Criterios de éxito

- Los pagos con datos válidos se confirman correctamente.
- Los datos incompletos o inválidos no generan pagos.
- Los errores identifican el campo o problema que debe corregirse.
- Los valores válidos ingresados se conservan después de una validación fallida.
- La cuenta de origen seleccionada y el monto aparecen correctamente en la confirmación.

## Observaciones para la exploración

Confirmar en la interfaz los nombres exactos de los campos, qué campos son obligatorios, el formato permitido para monto y teléfono, y el texto literal de cada mensaje. No asumir que una validación específica existe hasta verificarla en la aplicación.