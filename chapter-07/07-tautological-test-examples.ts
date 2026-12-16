// Tautological Test Examples - Chapter 7 Companion Code
// These demonstrate common AI-generated test anti-patterns and their fixes.

// BAD: Tests the mock, not the code
jest.mock('./emailService', () => ({ send: jest.fn(() => true) }));
expect(emailService.send()).toBe(true); // Always passes!

// BETTER: Test the actual behavior through the mock
jest.mock('./emailService');
const result = await userService.register({ email: 'test@example.com' });
expect(emailService.send).toHaveBeenCalledWith({
  to: 'test@example.com',
  subject: expect.stringContaining('Welcome'),
  body: expect.any(String)
});
expect(result.status).toBe('registered');

// BAD: Shallow assertion (checks that something happened, not what)
expect(mockFn).toHaveBeenCalled();

// BETTER: Checks what was actually passed
expect(mockFn).toHaveBeenCalledWith({
  userId: expectedId,
  action: 'update',
  timestamp: expect.any(Date)
});
