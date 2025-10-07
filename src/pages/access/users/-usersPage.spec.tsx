import { API_ROOT } from 'api';
import nock from 'nock';
import { fullAppRender, screen } from 'test/utils';
import { UsersPage } from './-usersPage';

const users = [
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      city: 'Gwenborough',
      zipcode: '92998-3874',
      geo: {
        lat: '-37.3159',
        lng: '81.1496',
      },
    },
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets',
    },
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
    address: {
      street: 'Victor Plains',
      suite: 'Suite 879',
      city: 'Wisokyburgh',
      zipcode: '90566-7771',
      geo: {
        lat: '-43.9509',
        lng: '-34.4618',
      },
    },
    phone: '010-692-6593 x09125',
    website: 'anastasia.net',
    company: {
      name: 'Deckow-Crist',
      catchPhrase: 'Proactive didactic contingency',
      bs: 'synergize scalable supply-chains',
    },
  },
];

describe('Users page', () => {
  it('loads and displays a list of users', async () => {
    // Setup API mock
    nock(API_ROOT).get('/users').reply(200, users);

    await fullAppRender(<UsersPage />, {
      initialRoute: { to: '/access/users' },
    });
    await screen.findByRole('link', {
      name: /leanne graham/i,
    });
    expect(
      screen.getByRole('link', {
        name: /leanne graham/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: /ervin howell/i,
      }),
    ).toBeInTheDocument();
  });
});
