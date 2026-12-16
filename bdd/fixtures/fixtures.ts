import { createBdd, test as base } from 'playwright-bdd';
import LoginPage from '../pages/loginpage';
import BillPayPage from '../pages/billpaypage';

type Fixtures = {
  loginPage: LoginPage;
  billPayPage: BillPayPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  billPayPage: async ({ page }, use) => {
    await use(new BillPayPage(page));
  },
});

export const { 
    Given, 
    When, 
    Then,
    AfterWorker,
    BeforeWorker,
    BeforeScenario,
    AfterScenario
 } = createBdd(test);