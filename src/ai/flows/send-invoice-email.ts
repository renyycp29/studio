'use server';
/**
 * @fileOverview A flow to send an invoice email to a client.
 *
 * - sendInvoiceEmail - A function that handles sending the invoice email.
 * - SendInvoiceEmailInput - The input type for the sendInvoiceEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const SendInvoiceEmailInputSchema = z.object({
  invoiceId: z.string().describe('The ID of the invoice.'),
  clientEmail: z.string().email().describe('The email address of the client to send the invoice to.'),
  freelancerName: z.string().describe('The name of the freelancer sending the invoice.'),
    invoiceAmount: z.number().describe('The total amount of the invoice.'),
    projectTitle: z.string().describe('The title of the project for which the invoice is being sent.'),
});

export type SendInvoiceEmailInput = z.infer<typeof SendInvoiceEmailInputSchema>;

// This is a placeholder for a real email sending service integration.
// In a real application, you would replace this with a call to a service like SendGrid, Mailgun, etc.
async function sendEmail(to: string, subject: string, htmlBody: string) {
    console.log('--- SENDING EMAIL ---');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log('Body:', htmlBody);
    console.log('---------------------');
    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In a real scenario, you might get a success/failure response from your email provider
    return { success: true };
}

const sendInvoiceEmailFlow = ai.defineFlow(
  {
    name: 'sendInvoiceEmailFlow',
    inputSchema: SendInvoiceEmailInputSchema,
    outputSchema: z.object({ success: z.boolean() }),
  },
  async (input) => {
    const subject = `Factura de ${input.freelancerName} para el proyecto "${input.projectTitle}"`;
    
    const htmlBody = `
      <h1>Hola,</h1>
      <p>Has recibido una nueva factura de <strong>${input.freelancerName}</strong> por un monto de <strong>$${input.invoiceAmount.toLocaleString()}</strong>.</p>
      <p>Proyecto: <strong>${input.projectTitle}</strong></p>
      <p>Puedes ver y pagar la factura en el siguiente enlace:</p>
      <a href="https://easywork-lhezv.web.app/dashboard/client/invoices/${input.invoiceId}">Ver Factura</a>
      <p>Gracias por tu negocio.</p>
      <p>Atentamente,<br>El equipo de EasyWork</p>
    `;

    const result = await sendEmail(input.clientEmail, subject, htmlBody);
    
    return { success: result.success };
  }
);


export async function sendInvoiceEmail(input: SendInvoiceEmailInput): Promise<{ success: boolean; }> {
  return sendInvoiceEmailFlow(input);
}
