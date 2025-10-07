import { API_ROOT } from 'api';
import type { PartialDeep } from 'type-fest';

export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

// Test util to simulate server delay and/or intermittent server errors
const delayedFetch = async (...params: Parameters<typeof fetch>) => {
  const delay = Number(import.meta.env.VITE_API_DELAY_MS);
  const errorRate = Number(import.meta.env.VITE_API_ERROR_RATE);
  if (delay > 0) {
    await new Promise((res) => setTimeout(res, Number(delay)));
  }
  if (errorRate && Math.random() < errorRate) {
    throw new Error('simulated server error');
  }
  return fetch(...params);
};

export const getUsers = async (): Promise<User[]> => {
  const users = await delayedFetch(`${API_ROOT}/users`);
  if (!users.ok) {
    throw new Error('Error fetching users');
  }
  return users.json();
};

export const getUser = async (userId: string): Promise<User> => {
  const user = await delayedFetch(`${API_ROOT}/users/${userId}`);
  if (!user.ok) {
    throw new Error('Error fetching user');
  }
  return user.json();
};

export const postUser = async (user: PartialDeep<User>) => {
  const response = await delayedFetch(`${API_ROOT}/users`, {
    method: 'POST',
    body: JSON.stringify(user),
  });
  if (!response.ok) {
    throw new Error('Error creating user');
  }
  return response.json();
};

export const patchUser = async (user: PartialDeep<User>) => {
  const response = await delayedFetch(`${API_ROOT}/users/${user.id}`, {
    method: 'PATCH',
    body: JSON.stringify(user),
  });
  if (!response.ok) {
    throw new Error('Error updating user');
  }
  return response.json();
};

export const deleteUser = async (userId: string) => {
  const response = await delayedFetch(`${API_ROOT}/users/${userId}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Error deleting user');
  }
  return null;
};
