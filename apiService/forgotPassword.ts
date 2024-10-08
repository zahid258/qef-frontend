export async function forgotPassword(email: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/forgot-password/request-email-otp`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email })
    }
  );

  if (!response.ok) {
    throw new Error('Failed to send password recovery email');
  }

  return response.json();
}
