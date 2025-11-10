import React from "react";
import { Link } from "react-router-dom";
const NotFoundPage = () => {
  return (
    <main>
      <section className="container w-full h-svh bg-sky-100 flex m-auto">
        <div className="p-10 bg-sky-200 flex flex-col items-center rounded-xl m-auto gap-3">
          <h1 className="m-auto text-3xl font-bold text-sky-400">
            Page Not Found
          </h1>
          <Link
            to="/"
            className=" hover:underline text-amber-500 bg-amber-300 px-2 rounded-md"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
};

export default NotFoundPage;
