// ./components/LoginPage.tsx
import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, User, Lock, ChevronRight, ShieldCheck, Gavel, CheckCircle2, AlertCircle } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (!username || !password) {
      setError('Vui lòng nhập tên đăng nhập và mật khẩu.');
      setIsLoading(false);
      return;
    }

    try {
      // Gọi trực tiếp backend
      const res = await fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
        credentials: 'include', // để nhận cookie từ BE
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || 'Đăng nhập thất bại');
      }

      const data = await res.json();
      setSuccess(true);

      setTimeout(() => {
        alert(`Đăng nhập thành công! Chào mừng ${data.username}`);
        // Ví dụ: chuyển hướng tới dashboard
        // router.push('/dashboard');
      }, 1000);

    } catch (err: any) {
      setError(err.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden">
      {/* Left panel và Right panel giữ nguyên code cũ */}
      {/* ... */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input label="Tên đăng nhập" placeholder="Ví dụ: demo_user" type="text" icon={User} value={username} onChange={(e) => setUsername(e.target.value)} disabled={isLoading || success} autoFocus />
        <Input label="Mật khẩu" placeholder="Nhập mật khẩu" type="password" icon={Lock} value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading || success} />
        <Button type="submit" className="w-full text-base h-12 group bg-gradient-to-r from-brand-800 to-brand-700 hover:to-brand-800 mt-2" isLoading={isLoading || success}>
          <span className="mr-2">Đăng Nhập</span>
          {!isLoading && !success && <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
        </Button>
      </form>
    </div>
  );
};
