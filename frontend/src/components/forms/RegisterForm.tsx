// app/register/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { useRouter, useSearchParams } from 'next/navigation';
import InputField from '../../components/ui/InputField';
import axios from 'axios';

export default function RegisterPage() {
  const { login, fetchUser } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const userRef = useRef<HTMLInputElement>(null);
  const errRef = useRef<HTMLParagraphElement>(null);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errMsg, setErrMsg] = useState('');

  // Focus inicial y manejo de login vía query params
  useEffect(() => {
    userRef.current?.focus();

    const googleSuccess = searchParams.get('google');
    if (googleSuccess) {
      fetchUser();
    }
  }, []); // Solo al montar

  // Validaciones
  const usernameValid = /^[A-Za-z0-9]{3,20}$/.test(username);
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordValid = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);
  const passwordsMatch = password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg('');

    if (!usernameValid || !emailValid || !passwordValid || !passwordsMatch) {
      setErrMsg('Por favor corrige los errores antes de enviar.');
      errRef.current?.focus();
      return;
    }

    try {
      await api.post('/auth/register', { username, email, password });
      await login(username, password);
      router.push('/dashboard');
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        setErrMsg(error.response?.data?.message || error.message);
      } else {
        setErrMsg('Error al registrarse.');
      }
      errRef.current?.focus();
    }
  };

  const handleGoogleRegister = () => {
    const params = new URLSearchParams({ redirect: '/dashboard' });
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google?${params.toString()}`;
  };

  return (
    <section className="flex justify-center mt-10 mb-10">
      <div className="bg-gray-900 text-white border-2 border-gray-700 rounded-lg p-8 max-w-md w-full shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>

        {errMsg && (
          <p ref={errRef} className="text-red-500 mb-4" aria-live="assertive">
            {errMsg}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputField
            label="Username"
            id="username"
            ref={userRef}
            value={username}
            onChange={setUsername}
            valid={username ? usernameValid : undefined}
            errorMsg={username && !usernameValid ? '3-20 caracteres, solo letras y números' : undefined}
            placeholder="Ingrese username"
          />

          <InputField
            label="Email"
            id="email"
            type="email"
            value={email}
            onChange={setEmail}
            valid={email ? emailValid : undefined}
            errorMsg={email && !emailValid ? 'Ej: correo@ejemplo.com' : undefined}
            placeholder="Ingrese su email"
          />

          <InputField
            label="Password"
            id="password"
            type="password"
            value={password}
            onChange={setPassword}
            valid={password ? passwordValid : undefined}
            errorMsg={password && !passwordValid ? 'Mínimo 6 caracteres, al menos 1 letra y 1 número' : undefined}
            placeholder="Ingrese su contraseña"
          />

          <InputField
            label="Confirm Password"
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            valid={confirmPassword ? passwordsMatch : undefined}
            errorMsg={confirmPassword && !passwordsMatch ? 'Debe coincidir con la contraseña' : undefined}
            placeholder="Repita su contraseña"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition-colors mt-4"
          >
            Register
          </button>

          <button
            type="button"
            onClick={handleGoogleRegister}
            className="bg-red-600 text-white p-2 rounded hover:bg-red-700 transition-colors mt-2"
          >
            Registrarse con Google
          </button>
        </form>
      </div>
    </section>
  );
}
