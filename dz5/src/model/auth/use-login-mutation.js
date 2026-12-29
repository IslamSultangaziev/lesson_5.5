import { useMutation } from '@tanstack/react-query'
import { authService } from '../../service/auth-service'
import { useNavigate } from 'react-router-dom'
import { useSession } from '../../hooks/use-session'
import { routeConfig } from '../../config/route-config'

export function useLoginMutation() {
    const navigate = useNavigate()
    const setAuthenticate = useSession((state) => state.setAuthenticate)

    const loginMutation = useMutation({
        mutationFn: authService.login,
        onSuccess(responseData) {
            if (responseData?.accessToken) {
                localStorage.setItem('token', responseData.accessToken)
            }
            setAuthenticate(true)
            navigate(routeConfig.catalog)
        },
        onError(error) {
            alert(error?.response?.data?.message || 'Login Failed')
        },
    })

    const handleLogin = (values) => {
        loginMutation.mutate(values)
    }

    return {
        handleLogin,
        isPending: loginMutation.isPending,
    }
}