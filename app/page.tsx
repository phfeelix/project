"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { RuleContent } from "@/components/RuleContent";
import { rulesData } from "@/lib/rules";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("general");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const currentCategory =
    rulesData.find((cat) => cat.id === activeCategory) || rulesData[0];

  return (
    <div className="w-full bg-white dark:bg-[#141414] overflow-hidden"> {/* <— corta scroll da página */}
      <Header onMenuClick={() => setSidebarOpen(true)} />

      {/* altura exata: 100vh - 4rem (header) - 1px (border) */}
      <div className="flex h-[calc(100vh-4rem-1px)]">
        <Sidebar
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* scroll só aqui */}
        <main className="flex-1 lg:ml-80 h-full overflow-y-auto">
          {/* evite empurrar a altura com padding vertical grande */}
          <div className="container max-w-none px-6 py-6 lg:px-8">
            <RuleContent category={currentCategory} />
          </div>
        </main>
      </div>
    </div>
  );
}
