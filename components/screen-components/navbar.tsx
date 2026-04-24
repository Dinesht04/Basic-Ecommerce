'use client';

import { redirect } from 'next/navigation';
import Search from './search';

export default function Navbar() {
  return (
    <div className="w-full flex justify-between h-fit bg-blue-600 text-white py-2">
      <div onClick={() => redirect('/')} className="mx-4">
        Logo
      </div>

      <div>
        <Search />
      </div>

      <div className="flex flex-row-reverse space-x-4 space-x-reverse mx-3">
        <div>cart</div>
        <div>profile</div>
      </div>
    </div>
  );
}
