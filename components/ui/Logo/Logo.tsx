import type { ComponentProps } from 'react'
import { Store } from 'lucide-react'
import { cn } from '@lib/utils'

type Props = ComponentProps<typeof Store>

const Logo = ({ className = '', ...props }: Props) => (
  <Store
    width={32}
    height={32}
    aria-hidden="true"
    className={cn('rounded-full bg-secondary p-1 text-primary', className)}
    {...props}
  />
)

export default Logo
