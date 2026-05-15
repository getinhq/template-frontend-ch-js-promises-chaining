import { describe, it, expect } from 'vitest';
import { loadUser } from './user.js';

describe('loadUser', () => {
  it('returns user details after id', async () => {
    const user = await loadUser();
    expect(user).toEqual({ id: 1, name: 'Ada' });
  });
});
