import { TextField, Button } from '@mui/material'

const LoginForm = (props) => {

    return (
        <div>
            <h2>Log in to application</h2>
            <form onSubmit={props.handleLogin}>
                <div>
                    <TextField
                        label = 'username'
                        value={props.username}
                        onChange={({ target }) => props.setUsername(target.value)}
                    />
                </div>
                <div>
                    <TextField
                        label ='password'
                        type="password"
                        value={props.password}
                        onChange={({ target }) => props.setPassword(target.value)}
                    />
                </div>
                <Button type="submit" variant="contained" style={{ marginTop: 10 }}>login</Button>
            </form>
        </div>
    )
}

export default LoginForm