import type { FetchDataProps } from '../types/api.type';
import type { CardData } from '../types/card.type';
import type { User } from '../types/user.type';

export function getUsersApiParams(): FetchDataProps<Record<string, unknown>> {
  return {
    url: 'https://randomuser.me/api/?gender=female&results=10',
    method: 'GET',
    useExternalUrl: true,
  };
}

export function getMatchesApiParams(): FetchDataProps<Record<string, unknown>> {
  return {
    url: 'matches',
    method: 'GET',
  };
}

export function postMatchApiParams(): FetchDataProps<User> {
  return {
    url: 'matches',
    method: 'POST',
    skipInitialFetch: true,
  };
}

export function getCardDataFromUser(users: User[]): CardData[] {
  return users.map((user) => ({
    id: user.id.value,
    name: `${user.name.first} ${user.name.last}`,
    url: user.picture.large,
  }));
}

export function filterCardData(
  cardDataList: User[],
  idToRemove: string
): User[] {
  return cardDataList.filter((card) => card.id.value !== idToRemove);
}
