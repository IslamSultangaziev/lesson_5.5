import { Button, Form, Input } from 'antd'
import { Link } from 'react-router-dom'
import { useRegisterMutation } from '../../model/auth/use-register-mutation'

export function RegisterForm() {
  const { mutate, isPending } = useRegisterMutation()

  const onFinish = (values) => {
    mutate(values)
  }

  return (
    <Form
      name="register-form"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      onFinish={onFinish}
      autoComplete="off"
    >
      <Form.Item
        label="Login"
        name="login"
        rules={[{ required: true, message: 'Введите логин' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: 'Введите email' },
          { type: 'email', message: 'Некорректный email' },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[
          { required: true, message: 'Введите пароль' },
          { min: 6, message: 'Минимум 6 символов' },
        ]}
      >
        <Input.Password />
      </Form.Item>

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit" loading={isPending}>
          {isPending ? 'Регистрация…' : 'Зарегистрироваться'}
        </Button>
      </Form.Item>

      <Link to="/auth?page=login">Уже есть аккаунт? Войти</Link>
    </Form>
  )
}