"use client";

import { motion } from 'framer-motion';
import { RuleCategory } from '@/lib/rules';
import { AlertTriangle } from 'lucide-react';

interface RuleContentProps {
  category: RuleCategory;
}

export function RuleContent({ category }: RuleContentProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" as const }
    }
  };

  return (
    <motion.div
      key={category.id}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl"
    >
      {/* Category Header */}
      <motion.div variants={itemVariants} className="mb-10">
        <div className="flex items-center gap-4 mb-5">
          <div className="p-3 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50 dark:from-orange-900/30 dark:to-orange-900/10 shadow-sm">
            {<category.icon className='w-7 h-7 text-orange-600 dark:text-orange-400' />}
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
            {category.title}
          </h1>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-400 ml-16">
          Diretrizes essenciais para manter a qualidade do roleplay no servidor.
        </p>
      </motion.div>

      {/* Rules */}
      <div className="space-y-14">
        {category.rules.map((rule, index) => (
          <motion.section
            key={rule.id}
            variants={itemVariants}
            className="relative"
          >
            {/* Rule Header */}
            <div className="flex items-center gap-4 mb-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white font-bold shadow-lg">
                {index + 1}
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{rule.title}</h2>
            </div>

            {/* Rule Content */}
            <div className="ml-14 space-y-5">
              <ul className="space-y-4">
                {rule.content.map((item, itemIndex) => (
                  <motion.li 
                    key={itemIndex} 
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: itemIndex * 0.1 }}
                  >
                    <div className="mt-2.5 h-2 w-2 rounded-full bg-orange-500 flex-shrink-0" />
                    <p className="text-gray-800 dark:text-gray-200 leading-relaxed text-base">{item}</p>
                  </motion.li>
                ))}
              </ul>

              {/* Highlights */}
              {rule.highlights && rule.highlights.length > 0 && (
                <motion.div 
                  className="mt-8 p-5 rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/10 border border-orange-200 dark:border-orange-700/30 shadow-sm"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                    <div className="space-y-3">
                      {rule.highlights.map((highlight, highlightIndex) => (
                        <p key={highlightIndex} className="text-base font-medium text-gray-900 dark:text-gray-100">
                          {highlight}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Divider */}
            {index < category.rules.length - 1 && (
              <div className="mt-14 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent" />
            )}
          </motion.section>
        ))}
      </div>
    </motion.div>
  );
}