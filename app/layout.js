
import './globals.css';

import Header from './components/Header';
import Footer from './components/Footer';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header /> {/*header component */}

        <main className="flex-grow">
          {children} {/*  HomePage */}
        </main>

        <Footer /> {/*footer component */}
      </body>
    </html>
  );
}