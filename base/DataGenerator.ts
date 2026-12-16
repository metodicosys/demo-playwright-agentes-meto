// base/DataGenerator.ts
import { randomInt, randomUUID } from 'crypto';

export class DataGenerator {
  private static readonly CITIES = ['Lima', 'Arequipa', 'Cusco', 'Trujillo', 'Miami', 'Austin'];
  private static readonly STATES = ['LI', 'AR', 'CU', 'TR', 'FL', 'TX'];
  private static readonly COMPANIES = ['Luz del Sur', 'Sedapal', 'Claro Servicios', 'Movistar Hogar', 'Entel Empresas'];

  private static pickRandom<T>(items: T[]): T {
    return items[randomInt(0, items.length)];
  }

  static randomDigits(length: number): string {
    return Array.from({ length }, () => randomInt(0, 10)).join('');
  }

  static generateBillPayData() {
    const suffix = randomUUID().slice(0, 5).toUpperCase();
    const accountNumber = this.randomDigits(6);

    return {
      payeeName: `${this.pickRandom(this.COMPANIES)} ${suffix}`, // Ej: "Luz del Sur A9F21"
      address: `Av. Principal ${randomInt(100, 999)}`,
      city: this.pickRandom(this.CITIES),
      state: this.pickRandom(this.STATES),
      zipCode: this.randomDigits(5),
      phone: `9${this.randomDigits(8)}`, // Teléfono válido de 9 dígitos
      account: accountNumber,
      verifyAccount: accountNumber,
      amount: String(randomInt(5, 50)),
    };
  }
}
