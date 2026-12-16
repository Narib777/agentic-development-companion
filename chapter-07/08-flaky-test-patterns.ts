// Flaky Test Patterns - Chapter 7 Companion Code
// Common sources of test flakiness and their fixes.

// BAD: Depends on timing
await createUser();
await sleep(100); // Hope it's saved by now?
const user = await getUser();

// BETTER: Wait for specific condition
await createUser();
await waitFor(() => getUser().then(u => u.status === 'created'));

// BAD: Tests depend on each other (shared state)
describe('users', () => {
  it('creates user', async () => {
    await createUser({ id: 1 });
  });
  it('finds user', async () => {
    const user = await findUser(1); // Depends on previous test!
  });
});

// BETTER: Each test sets up its own state
describe('users', () => {
  beforeEach(async () => {
    await clearDatabase();
  });
  it('creates and finds user', async () => {
    const created = await createUser({ name: 'Test' });
    const found = await findUser(created.id);
    expect(found).toEqual(created);
  });
});
