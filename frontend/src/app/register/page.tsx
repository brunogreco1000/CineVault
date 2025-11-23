'use client';
import { Suspense } from 'react';
import RegisterForm from '../../components/forms/RegisterForm';

export default function Page() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
