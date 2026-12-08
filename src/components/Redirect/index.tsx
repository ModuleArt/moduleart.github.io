import { FC, useEffect } from 'react'
import { Props } from './Props'
import { useNavigate } from 'react-router-dom'

export const Redirect: FC<Props> = ({ to }) => {
  const navigate = useNavigate()

  useEffect(() => {
    navigate(to, { replace: true })
  }, [navigate])

  return null
}
