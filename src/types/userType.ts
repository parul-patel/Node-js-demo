export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  dateOfBirth: Date;
  address: String;
  city: String;
  state: String;
  zipCode: Number;
  country: String;
  phoneNumber: Number;
  avatar: String;
  createdAt: Date;
  updatedAt: Date;
}
