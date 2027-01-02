import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { AxiosError } from 'axios'
import { authService } from '../../service/auth-service'
import { routeConfig } from '../../config/route-config.js'
import { useSession } from '../../hooks/use-session'

export function useRegisterMutation() {
  const navigate = useNavigate()
  const setAuthenticate = useSession((state) => state.setAuthenticate)

  const registerMutation = useMutation({
    mutationFn: authService.register,

    onSuccess(responseData) {
      const token =
        responseData?.accessToken ??
        responseData?.data?.accessToken ??
        responseData?.token

      if (token) {
        localStorage.setItem('token', token)
        setAuthenticate(true)
      }

      navigate(routeConfig.catalog)
    },

    onError(error) {
      if (error instanceof AxiosError) {
        alert(error.response?.data?.message || 'Ошибка регистрации')
      } else {
        alert('Ошибка регистрации')
      }
    },
  })

  return {
    mutate: registerMutation.mutate,
    isPending: registerMutation.isPending,
  }
}