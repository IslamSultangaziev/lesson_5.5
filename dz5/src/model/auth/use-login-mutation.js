import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authService } from '../../service/auth-service'
import { useSession } from '../../hooks/use-session'
import { routeConfig } from '../../config/route-config.js'

export function useLoginMutation() {
  const navigate = useNavigate()
  const setAuthenticate = useSession((state) => state.setAuthenticate)

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess(responseData) {
      const token = responseData?.accessToken ?? responseData?.data?.accessToken
      const refreshToken = responseData?.refreshToken ?? responseData?.data?.refreshToken

      if (token) localStorage.setItem('token', token)
      if (refreshToken) localStorage.setItem('refreshToken', refreshToken)

      setAuthenticate(true)
      navigate(routeConfig.catalog)
    },
    onError() {
      alert('Login Failed')
    },
  })

  return {
    mutate: loginMutation.mutate,
    isPending: loginMutation.isPending,
  }
}