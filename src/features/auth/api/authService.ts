type AuthResponse = {
  token: string
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function signInWithEmail(email: string, password: string) {
  await sleep(900)
  if (!email || !password) {
    throw new Error("Missing credentials")
  }
  return { token: btoa(email) } satisfies AuthResponse
}

export async function signUpWithEmail(
  name: string,
  email: string,
  password: string,
) {
  await sleep(1000)
  if (!name || !email || !password) {
    throw new Error("Missing details")
  }
  return { token: btoa(`${name}:${email}`) } satisfies AuthResponse
}
