import "./globals.css";
import Header from "./_comonents/ui/Header";
import { AuthProvider } from "./context/AuthContext";
// import { ReduxProvider } from "./store/store";
// import Header from "./_comonents/ui/Header";

export const metadata = {
  title: "Cyber Insurance Form",
  description: "Cyber Insurance Form",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white antialiased">
        <AuthProvider>
          {/* <Header /> */}
          <main className="">{children}</main>{" "}
          {/* Ensure body has content to scroll */}
        </AuthProvider>
      </body>
    </html>
  );
}
