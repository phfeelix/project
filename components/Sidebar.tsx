"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { X } from "lucide-react";
import { rulesData } from "@/lib/rules";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({
  activeCategory,
  onCategoryChange,
  isOpen,
  onClose,
}: SidebarProps) {
  const sidebarVariants: Variants = {
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 280,
        damping: 30,
      },
    },
    closed: {
      x: "-100%",
      opacity: 0,
      transition: {
        type: "spring" as const,
        stiffness: 280,
        damping: 30,
      },
    },
  };

  const overlayVariants = {
    open: { opacity: 1, transition: { duration: 0.2 } },
    closed: { opacity: 0, transition: { duration: 0.3 } },
  };

  return (
    <>
      {/* Overlay mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={overlayVariants}
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar mobile (animada) */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            className={cn(
              "fixed left-0 top-0 z-50 h-full w-80 bg-white dark:bg-[#0f0f0f]",
              "border-r border-gray-200 dark:border-[#202020] shadow-xl lg:hidden"
            )}
          >
            <div className="flex h-full flex-col">
              {/* Header mobile */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-[#202020]">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Navegação
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
                >
                  <X className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                </Button>
              </div>

              {/* Links */}
              <nav className="flex-1 overflow-y-auto p-6">
                <div className="space-y-3">
                  {rulesData.map((category) => {
                    const isActive = activeCategory === category.id;
                    return (
                      <motion.button
                        key={category.id}
                        onClick={() => {
                          onCategoryChange(category.id);
                          if (window.innerWidth < 1024) onClose();
                        }}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200",
                          isActive
                            ? "bg-orange-500/10 text-orange-700 dark:text-orange-300 border border-orange-500/20 shadow-md"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400"
                        )}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="flex-shrink-0 text-orange-500 dark:text-orange-400">
                          {<category.icon className="w-5 h-5" />}
                        </span>
                        <span className="font-medium text-sm">{category.title}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </nav>

              {/* Footer */}
              <div className="p-6 border-t border-gray-200 dark:border-[#202020]">
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  <p className="font-medium">Central RJ Regras</p>
                  <p className="mt-1 text-gray-400 dark:text-gray-500">Versão 1.0</p>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Sidebar desktop (fixa) */}
      <aside
        className={cn(
          "hidden lg:flex lg:flex-col lg:w-80 lg:border-r lg:border-gray-200 lg:dark:border-[#202020]",
          "lg:bg-white lg:dark:bg-[#141414] lg:shadow-none lg:static lg:h-[calc(100vh-4rem)] lg:top-16"
        )}
      >
        <nav className="flex-1 overflow-y-auto p-6">
          <div className="space-y-3">
            {rulesData.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-transform duration-150",
                    "focus:outline-none focus:ring-2 focus:ring-orange-400/50",
                    "active:scale-95 hover:scale-[1.02]",
                    isActive
                      ? "bg-orange-500/10 text-orange-700 dark:text-orange-300 border border-orange-500/20 shadow-md"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400"
                  )}
                >
                  <span className="flex-shrink-0 text-orange-500 dark:text-orange-400">
                    {<category.icon className="w-5 h-5" />}
                  </span>
                  <span className="font-medium text-sm">{category.title}</span>
                </button>
              );
            })}
          </div>
        </nav>
        <div className="p-6 border-t border-gray-200 dark:border-[#202020]">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            <p className="font-medium">Central RJ Regras</p>
            <p className="mt-1 text-gray-400 dark:text-gray-500">Versão 1.0</p>
          </div>
        </div>
      </aside>
    </>
  );
}
