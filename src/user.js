export function fetchUserId() {
  return Promise.resolve(1);
}

export function fetchUserDetails(id) {
  return Promise.resolve({ id, name: 'Ada' });
}

export function loadUser() {
  // TODO: chain .then() so details load after id
  return fetchUserId();
}
