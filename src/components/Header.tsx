import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 h-[56px] flex items-center">
        <Link to="/" className="text-[17px] font-bold text-gray-900 tracking-tight hover:opacity-70 transition-opacity">
          Info<span className="text-blue-500">Seek</span>
        </Link>
      </div>
    </header>
  );
}
