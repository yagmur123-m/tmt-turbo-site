import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return NextResponse.json({ error: 'Tüm alanlar zorunludur.' }, { status: 400 });
        }

        const data = await resend.emails.send({
            from: 'TMT Power Web <onboarding@resend.dev>', // Kendi domain adresinizle güncelleyebilirsiniz
            to: ['info@tmtpower.com.tr'],
            subject: `Yeni İletişim Mesajı - ${name}`,
            replyTo: email,
            html: `
        <h3>Web Sitenizden Yeni Mesaj Var</h3>
        <p><strong>Ad Soyad:</strong> ${name}</p>
        <p><strong>E-posta:</strong> ${email}</p>
        <p><strong>Mesaj:</strong></p>
        <p>${message}</p>
      `,
        });

        return NextResponse.json({ success: true, data });
    } catch (error) {
        return NextResponse.json({ error: 'E-posta gönderilemedi.' }, { status: 500 });
    }
}