import { useParams } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getByShortCode } from '../api/urlApi'
import { useEffect } from 'react'

export default function Redirect() {
  const { shortCode } = useParams({ from: '/$shortCode' })

  const { data, isLoading, isError } = useQuery({
    queryKey: ['shortcode', shortCode],
    queryFn: () => getByShortCode(shortCode),
    enabled: !!shortCode,
  })

  useEffect(() => {   
    if (data) {
      window.location.href = data.orginalUrl
    }
  }, [data])

  if (isLoading) return <p className="p-4 text-center">🔄 Redirecting...</p>
  if (isError || !data) return <p className="p-4 text-center text-red-500">❌ Invalid or expired link.</p>
  return null
}
