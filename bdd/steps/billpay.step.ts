import { Given, When, Then } from '../fixtures/fixtures';

Given('I am on the Bill Pay page', async ({ billPayPage }) => {
  await billPayPage.open();
  await billPayPage.expectFormReady();
});

When('I select Bill Pay from Account Services', async ({ billPayPage }) => {
  await billPayPage.open();
});

Then('the Bill Pay form and its controls are displayed', async ({ billPayPage }) => {
  await billPayPage.expectFormReady();
});

Given('I have entered valid payment details', async ({ billPayPage }) => {
  await billPayPage.fillValidPayment();
});

When('I submit the payment', async ({ billPayPage }) => {
  await billPayPage.submit();
});

When('I submit the payment without entering any details', async ({ billPayPage }) => {
  await billPayPage.submit();
});

Then('all required-field validation messages are displayed', async ({ billPayPage }) => {
  await billPayPage.expectAllRequiredValidations();
});

Then('the Bill Pay form remains available', async ({ billPayPage }) => {
  await billPayPage.expectFormRemainsAvailable();
});

When(
  'I leave the {string} field empty and submit the payment',
  async ({ billPayPage }, field: string) => {
    await billPayPage.clearField(field);
    await billPayPage.submit();
  },
);

Then(
  'the required validation message for {string} is displayed',
  async ({ billPayPage }, field: string) => {
    await billPayPage.expectRequiredValidation(field);
  },
);

Then(
  'the other payment details remain unchanged except for {string}',
  async ({ billPayPage }, field: string) => {
    // Verify unchanged inputs so only the invalid field needs correction.
    await billPayPage.expectOtherValuesRetained(field);
  },
);

When(
  'I enter different account numbers and submit the payment',
  async ({ billPayPage }) => {
    await billPayPage.setMismatchedAccounts();
    await billPayPage.submit();
  },
);

Then('the account mismatch validation message is displayed', async ({ billPayPage }) => {
  await billPayPage.expectAccountMismatchValidation();
});

Then('both account numbers remain available to correct', async ({ billPayPage }) => {
  await billPayPage.expectAccountValuesRetained();
});

Given(
  'I have entered valid payment details with an invalid amount {string}',
  async ({ billPayPage }, amount: string) => {
    await billPayPage.fillValidPayment();
    await billPayPage.setAmount(amount);
  },
);

Then('the invalid amount validation message is displayed', async ({ billPayPage }) => {
  await billPayPage.expectInvalidAmountValidation();
});

When('I correct the amount to a valid value and resubmit', async ({ billPayPage }) => {
  await billPayPage.setAmount('1.00');
  await billPayPage.submit();
});

Then('I see a successful payment confirmation', async ({ billPayPage }) => {
  await billPayPage.expectSuccess();
});

Then('no validation errors are visible', async ({ billPayPage }) => {
  await billPayPage.expectNoValidationErrors();
});
