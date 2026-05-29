import {useAuthStore} from '@/features/auth/stores/auth-store'
import {Button} from '@/components/ui/button'

export function DebugAuth() {
    const user = useAuthStore((state) => state.user)
    const setUser = useAuthStore((state) => state.setUser)

    return (
        <div className='space-y-4'>
            <pre>{JSON.stringify(user, null, 2)}</pre>

            <Button
            onClick={
                () => {
                    setUser(
                        {
                            id: '1',
                            email: 'john@company.com',
                            firstName: 'John',
                            lastName: 'Doe',
                            role: 'ADMIN'
                        }
                    )
                }
            }
            >Login Mock User</Button>
        </div>
    )
}