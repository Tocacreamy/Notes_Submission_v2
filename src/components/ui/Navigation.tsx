
const Navigation = () => {
  return (
    <header className="fixed w-dvw bg-green-200 h-25">
      <nav className="container flex gap-2">
        <h1>NoteApp</h1>
        <ul className="flex">
          <li>Arsip</li>
          <li>login</li>
          <li>add</li>
        </ul>
        <ul className="flex">
          <li>eng</li>
          <li>light</li>
        </ul>
      </nav>
    </header>
  );
};

export default Navigation;
