import { z } from 'zod';

export const SignupSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email address' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
  first_name: z.string().min(1, { message: 'First name is required' }),
  last_name: z.string().min(1, { message: 'Last name is required' }),
  phone_number: z.string().min(10, { message: 'Enter a valid phone number' }),
  national_id: z.string().min(1, { message: 'National ID is required' }),
  arb_first_name: z.string().optional(),
  arb_last_name: z.string().optional(),
  occupation: z.string().optional()
});
