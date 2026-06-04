import { User } from '../models/user.model';

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'zolazola1717@gmail.com',
    firstName: 'Zola',
    lastName: 'Zola',
    phoneNumber: '+33612345678',
    role: 'Customer',
  },
  {
    id: 'user-2',
    email: 'john@example.com',
    firstName: 'John',
    lastName: 'Doe',
    phoneNumber: '+15551234567',
    role: 'Customer',
  },
  {
    id: 'user-3',
    email: 'marie@example.com',
    firstName: 'Marie',
    lastName: 'Dupont',
    phoneNumber: '+33698765432',
    role: 'Customer',
  },
  {
    id: 'user-admin',
    email: 'admin@heaven.com',
    firstName: 'Admin',
    lastName: 'Heaven',
    phoneNumber: '+15559999999',
    role: 'Admin',
  },
];
