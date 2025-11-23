"use client";

export default function NewsletterInfo() {
  return (
    <section className="bg-gray-900 text-gray-200 border-t border-gray-700">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8 py-6 px-4">
        {/* CineVault */}
        <div className="flex-1 flex flex-col">
          <h2 className="text-xl font-bold text-white mb-4">CineVault</h2>
          <ul className="space-y-2 text-sm">
            <li>Movies</li>
            <li>TV-Series</li>
            <li>FAQ's</li>
            <li>DMCA</li>
          </ul>
        </div>

        {/* Genres */}
        <div className="flex-1 flex flex-col">
          <h2 className="text-xl font-bold text-white mb-4">Genres</h2>
          <ul className="space-y-2 text-sm">
            <li>Reality-TV</li>
            <li>Crime</li>
            <li>Horror</li>
            <li>Thriller</li>
            <li>Action</li>
          </ul>
        </div>

        {/* Country */}
        <div className="flex-1 flex flex-col">
          <h2 className="text-xl font-bold text-white mb-4">Country</h2>
          <ul className="space-y-2 text-sm">
            <li>United States</li>
            <li>Poland</li>
            <li>Thailand</li>
            <li>United Kingdom</li>
            <li>Canada</li>
          </ul>
        </div>

        {/* Subscribe */}
        <div className="flex-1 flex flex-col">
          <h2 className="text-xl font-bold text-white mb-4">Subscribe</h2>
          <p className="text-sm mb-2">
            Subscribe to the CineVault mailing list to receive updates on movies, tv-series and news of top movies.
          </p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Put your email"
              className="px-3 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mb-5 pt-6 text-sm text-gray-400 max-w-7xl mx-auto text-center">
        <p>CineVault - Watch Movies Online For Free and Download the latest movies without Registration at CineVault.net</p>
        <p className="mt-2">
          Disclaimer: This site does not store any files on its server. All contents are provided by non-affiliated third parties.
        </p>
      </div>
    </section>
  );
}
