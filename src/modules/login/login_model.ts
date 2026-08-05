export interface ILogin {
    session_generated_id: string;
    user_generated_id: string;
    jwt_token: string;
    login_time: Date;
    logout_time?: Date;
    is_active: boolean;
}

export default class LoginEntity implements ILogin {
    session_generated_id: string;
    user_generated_id: string;
    jwt_token: string;
    login_time: Date;
    logout_time?: Date;
    is_active: boolean;

    constructor(data: ILogin) {
        this.session_generated_id = data.session_generated_id;
        this.user_generated_id = data.user_generated_id;
        this.jwt_token = data.jwt_token;
        this.login_time = data.login_time;
        this.logout_time = data.logout_time;
        this.is_active = data.is_active;
    }
}