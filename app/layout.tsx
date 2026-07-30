import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TMT Turbo Motor Teknolojileri | Yüksek Performanslı Turbojet Çözümleri',
  description: 'TMT Turbo Motor Teknolojileri; savunma sanayii, enerji çözümleri ve uzay sistemleri için yenilikçi turbojet motorları ve ileri Ar-Ge altyapısı sunar.',
  keywords: ['TMT Power', 'Turbo Motor', 'Turbojet Motor', 'Savunma Sanayii', 'Gaz Türbinli Jeneratör', 'Turbopompa', 'Ar-Ge'],
  authors: [{ name: 'TMT Turbo Motor Teknolojileri' }],
  verification: {
    google: 'GLEtn0QDIivBp_4vSRoOOfpE97IhZie5wYONP_z30xY',
  },
  openGraph: {
    title: 'TMT Turbo Motor Teknolojileri',
    description: 'Yüksek performanslı turbojet motor teknolojileri ve havacılık çözümleri.',
    url: 'https://www.tmtpower.com.tr',
    siteName: 'TMT Power',
    locale: 'tr_TR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}