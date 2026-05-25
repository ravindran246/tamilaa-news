import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = {
  title: "Admin Login | Tamilaa News"
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="mb-6">
          <h1 className="font-serif text-4xl font-black">
            <span className="text-red-700">Tamilaa</span> Admin
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            செய்தி அறை நிர்வாகத்திற்குள் பாதுகாப்பாக உள்நுழையவும்.
          </p>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </section>
    </main>
  );
}
