import { sql } from '@vercel/postgres';
import {
  CustomerField,
  CustomersTableType,
  InvoiceForm,
  InvoicesTable,
  LatestInvoiceRaw,
  User,
  Revenue,
} from './definitions';
import { formatCurrency } from './utils';

// Mock data for development
const mockRevenue: Revenue[] = [
  { month: 'Jan', revenue: 2000 },
  { month: 'Feb', revenue: 1800 },
  { month: 'Mar', revenue: 2200 },
  { month: 'Apr', revenue: 2500 },
  { month: 'May', revenue: 2300 },
  { month: 'Jun', revenue: 3200 },
  { month: 'Jul', revenue: 3500 },
  { month: 'Aug', revenue: 3700 },
  { month: 'Sep', revenue: 2500 },
  { month: 'Oct', revenue: 2800 },
  { month: 'Nov', revenue: 3000 },
  { month: 'Dec', revenue: 4800 },
];

const mockLatestInvoices = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    image_url: '/customers/amy-burns.png',
    amount: '$157.00',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    image_url: '/customers/balazs-orban.png',
    amount: '$203.00',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    image_url: '/customers/delba-de-oliveira.png',
    amount: '$89.00',
  },
  {
    id: '4',
    name: 'Alice Brown',
    email: 'alice@example.com',
    image_url: '/customers/evil-rabbit.png',
    amount: '$342.00',
  },
  {
    id: '5',
    name: 'Charlie Wilson',
    email: 'charlie@example.com',
    image_url: '/customers/lee-robinson.png',
    amount: '$125.00',
  },
];

export async function fetchRevenue() {
  try {
    // For demo purposes, we'll simulate a delay
    console.log('Fetching revenue data...');
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Return mock data instead of database query
    return mockRevenue;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch revenue data.');
  }
}

export async function fetchLatestInvoices() {
  try {
    // Return mock data
    return mockLatestInvoices;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch the latest invoices.');
  }
}

export async function fetchCardData() {
  try {
    // Return mock data for cards
    return {
      numberOfInvoices: 12,
      numberOfCustomers: 8,
      totalPaidInvoices: '$15,000.00',
      totalPendingInvoices: '$3,500.00',
    };
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch card data.');
  }
}

export async function fetchFilteredInvoices(
  query: string,
  currentPage: number,
) {
  try {
    // Mock data for invoices table
    const mockInvoices: InvoicesTable[] = [
      {
        id: '1',
        amount: 15700,
        date: '2024-01-15',
        status: 'paid',
        name: 'John Doe',
        email: 'john@example.com',
        image_url: '/customers/amy-burns.png',
      },
      {
        id: '2',
        amount: 20300,
        date: '2024-01-18',
        status: 'pending',
        name: 'Jane Smith',
        email: 'jane@example.com',
        image_url: '/customers/balazs-orban.png',
      },
      {
        id: '3',
        amount: 8900,
        date: '2024-01-20',
        status: 'paid',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        image_url: '/customers/delba-de-oliveira.png',
      },
    ];

    // Filter mock data based on query
    const filteredInvoices = mockInvoices.filter(invoice =>
      invoice.name.toLowerCase().includes(query.toLowerCase()) ||
      invoice.email.toLowerCase().includes(query.toLowerCase()) ||
      invoice.amount.toString().includes(query) ||
      invoice.status.toLowerCase().includes(query.toLowerCase())
    );

    return filteredInvoices;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoices.');
  }
}

export async function fetchInvoicesPages(query: string) {
  try {
    // Mock total pages
    return 3;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total number of invoices.');
  }
}

export async function fetchInvoiceById(id: string) {
  try {
    // Mock invoice data
    const mockInvoice: InvoiceForm = {
      id: id,
      customer_id: '1',
      amount: 15700 / 100, // Convert from cents to dollars
      status: 'paid',
    };

    return mockInvoice;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoice.');
  }
}

export async function fetchCustomers() {
  try {
    // Mock customers data
    const mockCustomers: CustomerField[] = [
      { id: '1', name: 'John Doe' },
      { id: '2', name: 'Jane Smith' },
      { id: '3', name: 'Bob Johnson' },
      { id: '4', name: 'Alice Brown' },
      { id: '5', name: 'Charlie Wilson' },
    ];

    return mockCustomers;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchFilteredCustomers(query: string) {
  try {
    // Mock customers table data
    const mockCustomers: CustomersTableType[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        image_url: '/customers/amy-burns.png',
        total_invoices: 5,
        total_pending: '$500.00',
        total_paid: '$1,200.00',
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        image_url: '/customers/balazs-orban.png',
        total_invoices: 3,
        total_pending: '$250.00',
        total_paid: '$800.00',
      },
    ];

    // Filter based on query
    return mockCustomers.filter(customer =>
      customer.name.toLowerCase().includes(query.toLowerCase()) ||
      customer.email.toLowerCase().includes(query.toLowerCase())
    );
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch customer table.');
  }
}

export async function getUser(email: string) {
  try {
    // Mock user data
    const mockUser: User = {
      id: '1',
      name: 'Demo User',
      email: email,
      password: 'hashedpassword',
    };

    return mockUser;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
}

const ITEMS_PER_PAGE = 6;