# Ejecutar las pruebas

npx bddgen && NODE_ENV=desa ROLE=admin demo_web_desa_admin_username="metodio" demo_web_desa_admin_password="meto" npx playwright test --grep '@metodio'

npx bddgen && NODE_ENV=desa ROLE=admin demo_web_desa_admin_username="metodio" demo_web_desa_admin_password="meto" db_user="METO" db_password="tu_password_bd" npx playwright test --grep '@metodio'
