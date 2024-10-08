export async function verifyOtp(token: string, otp: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/forgot-password/verify-email-otp`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ token, otp })
    }
  );

  if (!response.ok) {
    throw new Error('Failed to verify OTP');
  }

  return response.json();
}
