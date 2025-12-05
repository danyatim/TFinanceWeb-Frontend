import React, {type Dispatch, type SetStateAction} from "react";

interface UserData {
    login: string,
    username: string,
    email: string,
    password: string,
    confirmPassword: string,
}
interface AuthFormProps {
    Data: UserData;
    setData: Dispatch<SetStateAction<UserData>>;
    inputLabel: string
    inputIdString: string
    inputName: string
    inputType: string
    Value: string | number
    inputPlaceholder: string
    disableFlag: boolean

}

const AuthForm: React.FC<AuthFormProps> = props => {
    return (
        <div className="form-group">
            <label htmlFor={props.inputIdString}>{props.inputLabel}</label>
            <input
                id={props.inputIdString}
                name={props.inputName}
                type={props.inputType}
                value={props.Value}
                onChange={(e) => props.setData({...props.Data, [e.target.name]: e.target.value})}
                placeholder={props.inputPlaceholder}
                disabled={props.disableFlag}
            />
        </div>
    )
}
export default AuthForm