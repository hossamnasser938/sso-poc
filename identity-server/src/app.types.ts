export interface ICreateUserParams {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  clientId: string;
  role: string;
}

export interface ILoginParams {
  email: string;
  password: string;
  clientId: string;
}