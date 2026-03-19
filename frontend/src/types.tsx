export type UserDob = {
  date: string;
  age: number;
};

export type User = {
  id?: string | number;
  name?: string;
  country?: string;
  dob?: UserDob;
  email?: string;
  gender?: string;
  phone?: string;
  petImage?: string;
};
