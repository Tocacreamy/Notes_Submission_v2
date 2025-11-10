import { Link } from "react-router-dom";
import { BiError } from "react-icons/bi";

const NotFoundPage = () => {
  return (
    <main className="min-h-screen bg-background dark:bg-background-d flex items-center justify-center px-4">
      <section className="text-center">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-10 max-w-md">
          <BiError className="w-24 h-24 mx-auto text-blue-500 mb-4" />
          <h1 className="text-4xl font-bold text-foreground dark:text-foreground-d mb-2">
            404
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Page Not Found
          </p>
          <p className="text-gray-500 dark:text-gray-500 mb-6">
            The page you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-200"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
};

export default NotFoundPage;
