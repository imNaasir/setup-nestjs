// src/seeds/users.seed.ts

import { createUser } from './user.factory';

export const usersSeedData = Array.from({ length: 10 }).map((_, index) =>
  createUser(index),
);
