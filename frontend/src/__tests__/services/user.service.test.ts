import { describe, expect, it } from 'vitest';
import {
  filterCardData,
  getCardDataFromUser,
  getMatchesApiParams,
  getUsersApiParams,
  postMatchApiParams,
} from '../../services/user.service';
import type { User } from '../../types/user.type';

describe('User Service', () => {
  describe('getUsersApiParams', () => {
    it('should return correct API params for getting users', () => {
      const params = getUsersApiParams();

      expect(params).toEqual({
        url: 'https://randomuser.me/api/?gender=female&results=10',
        method: 'GET',
        useExternalUrl: true,
      });
    });
  });

  describe('getMatchesApiParams', () => {
    it('should return correct API params for getting matches', () => {
      const params = getMatchesApiParams();

      expect(params).toEqual({
        url: 'matches',
        method: 'GET',
      });
    });
  });

  describe('postMatchApiParams', () => {
    it('should return correct API params for posting a match', () => {
      const params = postMatchApiParams();

      expect(params).toEqual({
        url: 'matches',
        method: 'POST',
        skipInitialFetch: true,
      });
    });
  });

  describe('getCardDataFromUser', () => {
    it('should convert User objects to CardData objects', () => {
      const mockUsers: User[] = [
        {
          gender: 'female',
          name: {
            title: 'Ms',
            first: 'Jane',
            last: 'Doe',
          },
          location: {
            street: {
              number: 123,
              name: 'Main St',
            },
            city: 'Anytown',
            state: 'Anystate',
            country: 'USA',
            postcode: 12345,
            coordinates: {
              latitude: '0',
              longitude: '0',
            },
            timezone: {
              offset: '-7:00',
              description: 'Mountain Time',
            },
          },
          email: 'jane.doe@example.com',
          login: {
            uuid: '123e4567-e89b-12d3-a456-426614174000',
            username: 'janedoe',
            password: 'password',
            salt: 'salt',
            md5: 'md5',
            sha1: 'sha1',
            sha256: 'sha256',
          },
          dob: {
            date: '1990-01-01',
            age: 30,
          },
          registered: {
            date: '2020-01-01',
            age: 2,
          },
          phone: '123-456-7890',
          cell: '098-765-4321',
          id: {
            name: 'SSN',
            value: '123-45-6789',
          },
          picture: {
            large: 'https://example.com/large.jpg',
            medium: 'https://example.com/medium.jpg',
            thumbnail: 'https://example.com/thumbnail.jpg',
          },
          nat: 'US',
        },
      ];

      const cardData = getCardDataFromUser(mockUsers);

      expect(cardData).toEqual([
        {
          id: '123-45-6789',
          name: 'Jane Doe',
          url: 'https://example.com/large.jpg',
        },
      ]);
    });
  });

  describe('filterCardData', () => {
    it('should filter out a user with the specified ID', () => {
      const mockUsers: User[] = [
        {
          id: { name: 'SSN', value: '123-45-6789' },
        } as User,
        {
          id: { name: 'SSN', value: '987-65-4321' },
        } as User,
      ];

      const filteredUsers = filterCardData(mockUsers, '123-45-6789');

      expect(filteredUsers).toHaveLength(1);
      expect(filteredUsers[0].id.value).toBe('987-65-4321');
    });

    it('should return the original array if no matching ID is found', () => {
      const mockUsers: User[] = [
        {
          id: { name: 'SSN', value: '123-45-6789' },
        } as User,
      ];

      const filteredUsers = filterCardData(mockUsers, 'non-existent-id');

      expect(filteredUsers).toEqual(mockUsers);
    });
  });
});
