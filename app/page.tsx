import { LoginScreen } from '@/components/login/login-screen'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ hub?: string }>
}) {
  const { hub } = await searchParams
  return <LoginScreen openHubPrompt={hub === '1'} />
}
