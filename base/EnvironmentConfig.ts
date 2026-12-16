import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnvFile } from "node:process";
import TestContext from "./TestContext";

// Mantiene soporte nativo para .env en local si existe (sin librerías externas)
const envFile = resolve(process.cwd(), ".env");
if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

export default class EnvironmentConfig {
    static get baseUrl(): string {
        // 1. Busca primero en environments.conf (ej. url.demo) mediante TestContext
        const context = TestContext.getInstance();
        const urlFromConf = context.getEnvVariable('url.demo');
        if (urlFromConf) {
            return urlFromConf;
        }

        // 2. Fallback: si no está en environments.conf, busca BASE_URL_DESA / BASE_URL_CERT
        return this.getRequiredVariable(
            `BASE_URL_${this.environment.toUpperCase()}`
        );
    }

    static get environment(): string {
        return (process.env.NODE_ENV || 'desa').trim().toLowerCase();
    }

    static get role(): string {
        return (process.env.ROLE || 'admin').trim().toLowerCase();
    }

    static get username(): string {
        return this.getRequiredVariable(
            `demo_web_${this.environment}_${this.role}_username`
        );
    }

    static get password(): string {
        return this.getRequiredVariable(
            `demo_web_${this.environment}_${this.role}_password`
        );
    }

    static get dbServer(): string {
        return this.getRequiredVariable('db.server');
    }

    static get dbName(): string {
        return this.getRequiredVariable('db.database');
    }

    static get dbUser(): string {
        const context = TestContext.getInstance();
        return context.getEnvVariable('db.user') || this.getRequiredVariable('db_user');
    }

    static get dbPassword(): string {
        const context = TestContext.getInstance();
        return context.getEnvVariable('db.password') || this.getRequiredVariable('db_password');
    }


    // Método extra opcional por si necesitas pedir un rol distinto al de la ejecución en un paso específico
    static getCredentialsForRole(customRole: string): { username: string; password: string } {
        const cleanRole = customRole.trim().toLowerCase();
        return {
            username: this.getRequiredVariable(`demo_web_${this.environment}_${cleanRole}_username`),
            password: this.getRequiredVariable(`demo_web_${this.environment}_${cleanRole}_password`),
        };
    }

    private static getRequiredVariable(variableName: string): string {
        // Busca en environments.conf y, si no está, cae automáticamente en process.env (Terminal / Vault)
        const value = TestContext.getInstance().getEnvVariable(variableName);
        if (!value) {
            throw new Error(
                `No se encontró la variable de entorno requerida: ${variableName}`
            );
        }
        return value;
    }
}
