import { Button, Checkbox, Form, Input } from 'antd'
import { Link } from 'react-router-dom'
import { useLoginMutation } from '../../model/auth/use-login-mutation'

export function LoginForm() {
    
    const { handleLogin, isPending } = useLoginMutation()

    return (
        <Form
            name="login-form"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            style={{ maxWidth: 600 }}
            initialValues={{ remember: true }}
            onFinish={handleLogin}
            autoComplete="off"
        >
            <Form.Item
                label="Login or Email"
                name="loginOrEmail"
                rules={[
                    { required: true, message: 'Please input your login or email!' },
                ]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Password"
                name="password"
                rules={[
                    { required: true, message: 'Please input your password!' },
                ]}
            >
                <Input.Password />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked" label={null}>
                <Checkbox>Запомнить меня</Checkbox>
            </Form.Item>

            <Form.Item label={null}>
                <Button type="primary" htmlType="submit" disabled={isPending}>
                    Login
                </Button>
            </Form.Item>

            <Link to="/auth?page=register">
                Нет аккаунта? Зарегистрироваться
            </Link>
        </Form>
    )
}