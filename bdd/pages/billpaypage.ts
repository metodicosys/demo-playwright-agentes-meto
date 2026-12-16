import { expect, type Locator, type Page } from '@playwright/test';

type BillPayField =
  | 'Payee Name'
  | 'Address'
  | 'City'
  | 'State'
  | 'Zip Code'
  | 'Phone #'
  | 'Account #'
  | 'Verify Account #'
  | 'Amount';

const requiredValidation: Record<BillPayField, { id: string; message: string }> = {
  'Payee Name': { id: 'validationModel-name', message: 'Payee name is required.' },
  Address: { id: 'validationModel-address', message: 'Address is required.' },
  City: { id: 'validationModel-city', message: 'City is required.' },
  State: { id: 'validationModel-state', message: 'State is required.' },
  'Zip Code': { id: 'validationModel-zipCode', message: 'Zip Code is required.' },
  'Phone #': { id: 'validationModel-phoneNumber', message: 'Phone number is required.' },
  'Account #': { id: 'validationModel-account-empty', message: 'Account number is required.' },
  'Verify Account #': {
    id: 'validationModel-verifyAccount-empty',
    message: 'Account number is required.',
  },
  Amount: { id: 'validationModel-amount-empty', message: 'The amount cannot be empty.' },
};

export default class BillPayPage {
  private readonly fields: Record<BillPayField, Locator>;
  private readonly fromAccount: Locator;
  private readonly sendPaymentButton: Locator;
  private payeeName = '';
  private sourceAccountId = '';

  constructor(private readonly page: Page) {
    this.fields = {
      'Payee Name': page.locator('[name="payee.name"]'),
      Address: page.locator('[name="payee.address.street"]'),
      City: page.locator('[name="payee.address.city"]'),
      State: page.locator('[name="payee.address.state"]'),
      'Zip Code': page.locator('[name="payee.address.zipCode"]'),
      'Phone #': page.locator('[name="payee.phoneNumber"]'),
      'Account #': page.locator('[name="payee.accountNumber"]'),
      'Verify Account #': page.locator('[name="verifyAccount"]'),
      Amount: page.locator('[name="amount"]'),
    };
    this.fromAccount = page.locator('select[name="fromAccountId"]');
    this.sendPaymentButton = page.locator('input[value="Send Payment"]');
  }

  async open(): Promise<void> {
    await this.page.getByRole('link', { name: 'Bill Pay', exact: true }).click();
  }

  async expectFormReady(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Bill Payment Service' })).toBeVisible();
    for (const field of Object.values(this.fields)) {
      await expect(field).toBeVisible();
    }
    await expect(this.fromAccount).toBeVisible();
    await expect(this.fromAccount.locator('option')).not.toHaveCount(0);
    await expect(this.fromAccount).toHaveValue(/.+/);
    await expect(this.sendPaymentButton).toBeVisible();
  }

  async fillValidPayment(): Promise<void> {
    // Keep the payee unique so successful payments from separate runs are distinguishable.
    this.payeeName = `BillPay Test ${Date.now()}`;
    this.sourceAccountId = await this.fromAccount.inputValue();
    const values: Record<BillPayField, string> = {
      'Payee Name': this.payeeName,
      Address: '123 Main St',
      City: 'Austin',
      State: 'TX',
      'Zip Code': '78701',
      'Phone #': '5551234567',
      'Account #': '111222',
      'Verify Account #': '111222',
      Amount: '1.00',
    };
    for (const [field, value] of Object.entries(values) as [BillPayField, string][]) {
      await this.fields[field].fill(value);
    }
  }

  async clearField(field: string): Promise<void> {
    await this.fields[this.getField(field)].fill('');
  }

  async setAmount(amount: string): Promise<void> {
    await this.fields.Amount.fill(amount);
  }

  async setMismatchedAccounts(): Promise<void> {
    await this.fields['Account #'].fill('111222');
    await this.fields['Verify Account #'].fill('333444');
  }

  async submit(): Promise<void> {
    await this.sendPaymentButton.click();
  }

  async expectRequiredValidation(field: string): Promise<void> {
    const validation = requiredValidation[this.getField(field)];
    await expect(this.page.locator(`#${validation.id}`)).toHaveText(validation.message);
    await expect(this.page.locator(`#${validation.id}`)).toBeVisible();
  }

  async expectAllRequiredValidations(): Promise<void> {
    await expect(this.page.locator('span.error:visible')).toHaveCount(9);
    for (const field of Object.keys(requiredValidation) as BillPayField[]) {
      await this.expectRequiredValidation(field);
    }
  }

  async expectOtherValuesRetained(blankField: string): Promise<void> {
    const clearedField = this.getField(blankField);
    const values: Record<BillPayField, string> = {
      'Payee Name': this.payeeName,
      Address: '123 Main St',
      City: 'Austin',
      State: 'TX',
      'Zip Code': '78701',
      'Phone #': '5551234567',
      'Account #': '111222',
      'Verify Account #': '111222',
      Amount: '1.00',
    };
    for (const [field, value] of Object.entries(values) as [BillPayField, string][]) {
      if (field !== clearedField) {
        await expect(this.fields[field]).toHaveValue(value);
      }
    }
  }

  async expectAccountMismatchValidation(): Promise<void> {
    await expect(this.page.locator('#validationModel-verifyAccount-mismatch'))
      .toHaveText('The account numbers do not match.');
    await expect(this.page.locator('#validationModel-verifyAccount-mismatch')).toBeVisible();
  }

  async expectInvalidAmountValidation(): Promise<void> {
    await expect(this.page.locator('#validationModel-amount-invalid'))
      .toHaveText('Please enter a valid amount.');
    await expect(this.page.locator('#validationModel-amount-invalid')).toBeVisible();
  }

  async expectFormRemainsAvailable(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Bill Payment Service' })).toBeVisible();
    await expect(this.fields['Payee Name']).toBeVisible();
    await expect(this.sendPaymentButton).toBeVisible();
  }

  async expectSuccess(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Bill Payment Complete' })).toBeVisible();
    await expect(
      this.page.getByText(
        `Bill Payment to ${this.payeeName} in the amount of $1.00 from account ${this.sourceAccountId} was successful.`,
      ),
    ).toBeVisible();
    await expect(this.page.locator('span.error:visible')).toHaveCount(0);
  }

  async expectAccountValuesRetained(): Promise<void> {
    await expect(this.fields['Account #']).toHaveValue('111222');
    await expect(this.fields['Verify Account #']).toHaveValue('333444');
  }

  async expectNoValidationErrors(): Promise<void> {
    await expect(this.page.locator('span.error:visible')).toHaveCount(0);
  }

  private getField(field: string): BillPayField {
    if (Object.prototype.hasOwnProperty.call(this.fields, field)) {
      return field as BillPayField;
    }
    throw new Error(`Unknown Bill Pay field: ${field}`);
  }
}
