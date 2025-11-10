import { Outlet } from "react-router-dom";
import Navigation from "../components/ui/Navigation";

const HomePage = () => {


  return (
    <>
      <Navigation />
      <main className="pt-20 w-full flex px-2 md:px-5 text-foreground bg-background dark:text-foreground-d dark:bg-background-d">
        <Outlet />
      </main>
    </>
  );
};

export default HomePage;
