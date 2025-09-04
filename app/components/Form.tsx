"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Search from "./Search";
import { Search as Magnifier } from "lucide-react";

const Form = () => {
  const [city, setCity] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/${city}`);
  };

  return (
    <form onSubmit={handleSearch} className="relative">
      <Search onSelect={setCity} />
      {city && (
        <button type="submit" className="absolute top-2 right-2 rounded-full p-2 border cursor-pointer">
          <Magnifier/>
        </button>
      )}
    </form>
  );
};

export default Form;
