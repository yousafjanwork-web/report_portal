export const subscriptions = [
  {
    id: 1,
    service: "Zaheen KG2 - English",
    msisdn: "923001234567",
    subDate: "2025-01-10",
    status: "Active",
    unsubDate: null,
    plan: "Monthly",
    amount: 500,
  },
  {
    id: 2,
    service: "Zaheen Grade 5 - Math",
    msisdn: "923009876543",
    subDate: "2025-02-15",
    status: "Inactive",
    unsubDate: "2025-03-20",
    plan: "Yearly",
    amount: 4500,
  },
  {
    id: 3,
    service: "Zaheen Grade 12 - Science",
    msisdn: "923331122334",
    subDate: "2025-03-01",
    status: "Active",
    unsubDate: null,
    plan: "Monthly",
    amount: 700,
  },
  {
    id: 4,
    service: "Zaheen KG2 - Urdu",
    msisdn: "923451234000",
    subDate: "2025-03-10",
    status: "Active",
    unsubDate: null,
    plan: "Monthly",
    amount: 500,
  },
  {
    id: 5,
    service: "Zaheen Grade 10 - Physics",
    msisdn: "923215559876",
    subDate: "2025-04-01",
    status: "Active",
    unsubDate: null,
    plan: "Yearly",
    amount: 4200,
  },
];

export const messages = [
  {
    id: 1,
    from: "923001234567",
    subject: "Cannot access KG2 course",
    message:
      "Hello, I subscribed to KG2 English but I cannot find where to start the lessons.",
    date: "2025-04-01",
    status: "Unread",
  },
  {
    id: 2,
    from: "923009876543",
    subject: "Refund request",
    message:
      "I accidentally subscribed twice. Please help me cancel one subscription.",
    date: "2025-04-02",
    status: "Read",
  },
  {
    id: 3,
    from: "923331122334",
    subject: "Grade 12 science videos not loading",
    message:
      "The video lectures in Grade 12 Science are not playing on my phone.",
    date: "2025-04-05",
    status: "Unread",
  },
];

// These are the admin login credentials.

export const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "zaheen123",
};
