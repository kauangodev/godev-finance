import { z } from 'zod';
export const workspaceSchema=z.enum(['personal','business']);
export const incomeModelSchema=z.enum(['daily_rate','freelance','business_billing','fixed_salary']);
export const paymentMethodSchema=z.enum(['pix','credit_card','transfer','wise','cash','boleto']);
export const revenueStatusSchema=z.enum(['received','pending','overdue']);
export const revenueSchema=z.object({id:z.string(),userId:z.string(),workspace:workspaceSchema,incomeModel:incomeModelSchema,title:z.string().min(2),clientOrSource:z.string().min(2),amountCents:z.number().int().positive(),quantity:z.number().positive().default(1),unitAmountCents:z.number().int().positive(),date:z.string(),expectedDate:z.string(),receivedAt:z.string().nullable().default(null),status:revenueStatusSchema,accountId:z.string().nullable().default(null),categoryId:z.string().nullable().default(null),paymentMethod:paymentMethodSchema,notes:z.string().optional(),groupId:z.string().optional()});
export const revenueInput=revenueSchema.omit({id:true,userId:true});
export const revenuePresetSchema=z.object({workspace:workspaceSchema,defaultDailyRateCents:z.number().int().positive(),daysPerWeek:z.number().int().min(1).max(7),defaultAccountId:z.string(),defaultPaymentMethod:paymentMethodSchema});
export type Revenue=z.infer<typeof revenueSchema>; export type Workspace=z.infer<typeof workspaceSchema>; export type IncomeModel=z.infer<typeof incomeModelSchema>; export type RevenuePreset=z.infer<typeof revenuePresetSchema>;
