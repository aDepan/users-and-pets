import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

import type { User } from '../src/types';

type SuccessResponse = {
  users: User[];
};

type ErrorResponse = {
  status: number;
  body?: Record<string, unknown>;
};

type MockResponse = SuccessResponse | ErrorResponse;

type ApiHandler = (requestUrl: URL) => MockResponse;

const buildUser = (index: number, country = 'US'): User => ({
  id: `user-${country}-${index}`,
  name: `Person ${index}`,
  country,
  email: `person${index}@example.com`,
  gender: index % 2 === 0 ? 'female' : 'male',
  phone: `555-000-${String(index).padStart(4, '0')}`,
  dob: {
    date: '1990-01-01T00:00:00.000Z',
    age: 20 + (index % 30),
  },
  petImage: `https://example.com/dog-${index}.jpg`,
});

async function mockApi(page: Page, handler: ApiHandler) {
  await page.route('**/api/users-with-pet**', async route => {
    const requestUrl = new URL(route.request().url());
    const response = handler(requestUrl);

    if ('status' in response && response.status >= 400) {
      await route.fulfill({
        status: response.status,
        contentType: 'application/json',
        body: JSON.stringify(response.body ?? {}),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

test('fetches and renders requested users', async ({ page }) => {
  await mockApi(page, requestUrl => {
    const results = Number(requestUrl.searchParams.get('results') ?? '10');
    return {
      users: Array.from({ length: results }, (_, index) => buildUser(index + 1)),
    };
  });

  await page.goto('/');
  await page.getByRole('button', { name: 'Fetch persons' }).click();

  await expect(page.getByText('Showing 10 of 10 requested users', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Person 1', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Person 10', exact: true })).toBeVisible();
});

test('sends nationality filter to backend', async ({ page }) => {
  let seenNationality = '';

  await mockApi(page, requestUrl => {
    seenNationality = requestUrl.searchParams.get('nationality') ?? '';
    return { users: [buildUser(1, seenNationality || 'US')] };
  });

  await page.goto('/');
  await page.getByLabel('Country to request').selectOption('IN');
  await page.getByRole('button', { name: 'Fetch persons' }).click();

  await expect.poll(() => seenNationality).toBe('IN');
  await expect(page.getByText('IN', { exact: true })).toBeVisible();
});

test('shows an error message when the API fails', async ({ page }) => {
  await mockApi(page, () => ({ status: 500, body: { message: 'boom' } }));

  await page.goto('/');
  await page.getByRole('button', { name: 'Fetch persons' }).click();

  await expect(page.getByText('Request failed with status 500', { exact: true })).toBeVisible();
});

test('loads additional pages for large requests', async ({ page }) => {
  await mockApi(page, requestUrl => {
    const pageNumber = Number(requestUrl.searchParams.get('page') ?? '1');
    const results = Number(requestUrl.searchParams.get('results') ?? '10');
    const start = (pageNumber - 1) * results + 1;

    return {
      users: Array.from({ length: results }, (_, index) => buildUser(start + index)),
    };
  });

  await page.goto('/');
  await page.getByLabel('Number of users').fill('60');
  await page.getByRole('button', { name: 'Fetch persons' }).click();

  await expect(page.getByText('Showing 24 of 60 requested users', { exact: true })).toBeVisible();
  await page.getByRole('heading', { name: 'Person 12', exact: true }).scrollIntoViewIfNeeded();
  await expect(page.getByText('Showing 48 of 60 requested users', { exact: true })).toBeVisible({
    timeout: 10000,
  });
});
