interface RandomUserAPIResponse {
  results: {
    login: {
      uuid: string;
    };
    name: {
      first: string;
      last: string;
    };
    email: string;
  }[];
}

export type StoredUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
};

export async function fetchRandomUser(): Promise<StoredUser> {
  const res = await fetch('https://randomuser.me/api/?results=1&nat=us', {
    cache: 'no-store',
  });

  if (!res.ok) throw new Error('Failed to fetch user');

  const data: RandomUserAPIResponse = await res.json()
  const u = data.results[0];

  return {
    id: u.login?.uuid ?? crypto.randomUUID(),
    firstName: u.name?.first ?? 'Guest',
    lastName: u.name?.last ?? 'User',
    email: u.email ?? 'guest@example.com',
  };
}
