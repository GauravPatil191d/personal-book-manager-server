export interface IUser {
  user_generated_id : string;
  name: string;
  email: string;
  mobile: string;
  password: string;

  createdAt?: Date;
  updatedAt?: Date;
}


export default class UserEntity implements IUser {
  user_generated_id: string; 
  name: string;
  email: string;
  mobile: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(data: IUser) {
    this.user_generated_id = data.user_generated_id
    this.name = data.name;
    this.email = data.email;
    this.mobile = data.mobile;
    this.password = data.password;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }
}