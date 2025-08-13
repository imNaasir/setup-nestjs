// src/seeds/user.factory.ts

const names = ['haadi', 'ise', 'mohamed', 'ahmed', 'farah'];
const alphabet = 'abcdefghijklmnopqrstuvwxyz';

function getRandomEmail(): string {
  const length = Math.floor(Math.random() * 10) + 5; // Random length between 5 and 14
  let emailPrefix = '';
  for (let i = 0; i < length; i++) {
    emailPrefix += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
  }
  return `${emailPrefix}@gmail.com`;
}

export function createUser(index: number) {
  return {
    first_name: names[Math.floor(Math.random() * names.length)],
    last_name: names[Math.floor(Math.random() * names.length)],
    role: 'user',
    phone: `123456789${index % 10}`,
    email: getRandomEmail(),
    password: 'password',
    status: 'active',
  };
}
