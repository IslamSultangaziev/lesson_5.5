import { useMutation } from '@tanstack/react-query'
import { authService } from '../../service/auth-service'
import { useNavigate } from 'react-router-dom'
import { routeConfig } from '../../config/route-config'
import { useSession } from '../../hooks/use-session'
import { AxiosError } from 'axios'

export function useRegisterMutation() {
    const navigate = useNavigate()
    const setAuthenticate = useSession((state) => state.setAuthenticate)

    const registerMutation = useMutation({
        mutationFn: authService.register,
        onSuccess(responseData) {
            if (responseData?.accessToken) {
                localStorage.setItem('token', responseData.accessToken)
                setAuthenticate(true)
            }
            navigate(routeConfig.catalog)
        },
        onError(error) {
            if (error instanceof AxiosError) {
                alert(error.response?.data?.message || 'Register Failed')
            }
        },
    })

    const handleRegister = (values) => {
        registerMutation.mutate(values)
    }

    return {
        handleRegister,
        isPending: registerMutation.isPending,
    }
}