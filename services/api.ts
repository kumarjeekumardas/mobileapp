// Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface Job {
  id: string;
  title: string;
  description?: string;
  type: string;
  category: string;
  image: string;
  location: string;
  price: number;
  mobile: string;
  userId: string;
  createdAt: string;
}

export type LoginCredentials = { email: string; password: string };
export type SignupCredentials = { name: string; email: string; password: string };

// Initial Data
const INITIAL_CATEGORIES = ['All', 'Cleaning', 'Plumbing', 'Electrician', 'Moving', 'Painting', 'Gardening'];
const INITIAL_JOB_TYPES = ['One-time', 'Recurring', 'Contract', 'Urgent'];

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const initializeData = () => {
  if (!localStorage.getItem('sow_jobs')) {
    localStorage.setItem('sow_jobs', JSON.stringify([]));
  }
  if (!localStorage.getItem('sow_categories')) {
    localStorage.setItem('sow_categories', JSON.stringify(INITIAL_CATEGORIES));
  }
  if (!localStorage.getItem('sow_users')) {
    // Create default admin
    const admin: User & { password: string } = {
      id: 'admin-1',
      name: 'Super Admin',
      email: 'admin@sow.com',
      role: 'ADMIN',
      password: 'password'
    };
    localStorage.setItem('sow_users', JSON.stringify([admin]));
  }
};

// Auth Services
export const loginUser = async (creds: LoginCredentials): Promise<User | null> => {
  await delay(500);
  const users = JSON.parse(localStorage.getItem('sow_users') || '[]');
  
  // Allow 'admin' username as alias for 'admin@sow.com' for convenience
  const isEmailOrAdmin = (u: any) => (u.email === creds.email || (creds.email === 'admin' && u.role === 'ADMIN'));
  
  const user = users.find((u: any) => isEmailOrAdmin(u) && u.password === creds.password);
  
  if (user) {
    const { password, ...safeUser } = user;
    return safeUser;
  }
  return null;
};

export const registerUser = async (creds: SignupCredentials): Promise<User> => {
  await delay(500);
  const users = JSON.parse(localStorage.getItem('sow_users') || '[]');
  
  // Simple check if admin
  const role = creds.email.includes('admin') ? 'ADMIN' : 'USER';
  
  const newUser = {
    id: Math.random().toString(36).substr(2, 9),
    name: creds.name,
    email: creds.email,
    password: creds.password, // In real app, hash this
    role
  };
  
  users.push(newUser);
  localStorage.setItem('sow_users', JSON.stringify(users));
  
  const { password, ...safeUser } = newUser;
  return safeUser as User;
};

// Data Services
export const getJobs = async (): Promise<Job[]> => {
  await delay(300);
  return JSON.parse(localStorage.getItem('sow_jobs') || '[]');
};

export const createJob = async (jobData: Omit<Job, 'id' | 'createdAt'>): Promise<Job> => {
  await delay(600);
  const jobs = JSON.parse(localStorage.getItem('sow_jobs') || '[]');
  const newJob: Job = {
    ...jobData,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString()
  };
  jobs.unshift(newJob);
  localStorage.setItem('sow_jobs', JSON.stringify(jobs));
  return newJob;
};

export const getCategories = async (): Promise<string[]> => {
  return JSON.parse(localStorage.getItem('sow_categories') || JSON.stringify(INITIAL_CATEGORIES));
};

export const addCategory = async (category: string) => {
  const cats = await getCategories();
  if (!cats.includes(category)) {
    cats.push(category);
    localStorage.setItem('sow_categories', JSON.stringify(cats));
  }
};

export const getJobTypes = async (): Promise<string[]> => {
  return INITIAL_JOB_TYPES;
};

export const getAllUsers = async (): Promise<User[]> => {
    const users = JSON.parse(localStorage.getItem('sow_users') || '[]');
    return users.map(({ password, ...u }: any) => u);
};