export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold text-blue-500 mb-2">CineVault</h2>
        <p className="text-gray-400">
          Tu hub secreto de películas y series. Descubre contenido exclusivo y underrated.
        </p>
        <p className="text-gray-500 text-sm mt-2">
          © {new Date().getFullYear()} CineVault. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
