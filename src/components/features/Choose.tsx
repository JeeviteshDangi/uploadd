// components/features/Choose.tsx
"use client";
import { useState } from "react";
import { SiPython, SiReact, SiNextdotjs, SiAngular, SiHtml5, SiJavascript } from "react-icons/si";
import Image from "next/image";

interface ChooseProps {
  onSelect?: (option: string) => void;
  selectedOption?: string | null;
}

const techOptions = [
  { id: 'python', name: 'Python', icon: SiPython, color: 'text-[#2B9FD7]' },
  { id: 'react', name: 'React', icon: SiReact, color: 'text-[#00D8FF]' },
  { id: 'nextjs', name: 'Next.js', icon: SiNextdotjs, color: 'text-gray-700' },
  { id: 'angular', name: 'Angular', icon: SiAngular, color: 'text-[#DD0031]' },
  { id: 'html5', name: 'HTML5', icon: SiHtml5, color: 'text-[#E34F26]' },
  { id: 'javascript', name: 'JavaScript', icon: SiJavascript, color: 'text-[#F7DF1E]' },
];

export default function Choose({ onSelect, selectedOption: propSelectedOption }: ChooseProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalSelectedOption, setInternalSelectedOption] = useState<string | null>(null);
  
  // Use prop value if provided, otherwise use internal state
  const selectedOption = propSelectedOption !== undefined ? propSelectedOption : internalSelectedOption;

  const handleSelect = (option: string) => {
    setInternalSelectedOption(option);
    setIsOpen(false);
    onSelect?.(option);
  };

  return (
    <div className="relative">
      <div
        className="inline-flex items-center justify-between bg-white shadow-sm cursor-pointer"
        style={{
          width: '495px',
          height: '68px',
          borderRadius: '25px',
          borderRight: '2px solid #CDD4FE'
        }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Choose stack"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2 md:gap-3 pl-6">
          {techOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <div
                key={option.id}
                className={`w-[32px] h-[30px] flex items-center justify-center cursor-pointer hover:opacity-70 transition-opacity ${option.color}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelect(option.id);
                }}
              >
                <IconComponent className="w-[30px] h-[30px]" aria-hidden="true" />
              </div>
            );
          })}
          <div 
            className="mx-2"
            style={{
              width: '43px',
              height: '0px',
              border: '1px solid #667BFF',
              opacity: 1,
              transform: 'rotate(90deg)'
            }}
          ></div>
        </div>
        <div className="inline-flex items-center gap-2 pr-8">
          <span 
            className="font-ibm-plex font-semibold text-black"
            style={{
              fontSize: '24px',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}
          >
            {selectedOption ? techOptions.find(opt => opt.id === selectedOption)?.name || 'Choose' : 'Choose'}
          </span>
          <Image
            src="/images/choose-arrow.png"
            alt="Choose arrow"
            width={20}
            height={20}
            className={`w-7 h-7 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
            style={{
              transform: isOpen ? 'rotate(90deg)' : 'rotate(90deg)'
            }}
          />
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-25px shadow-lg border border-gray-200 z-50">
          {techOptions.map((option) => {
            const IconComponent = option.icon;
            const isSelected = selectedOption === option.id;
            return (
              <div
                key={option.id}
                className={`flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 ${
                  isSelected ? 'bg-blue-50' : ''
                }`}
                onClick={() => handleSelect(option.id)}
              >
                <IconComponent className={`w-[30px] h-[30px] ${option.color}`} aria-hidden="true" />
                <span className={`font-ibm-plex font-medium ${isSelected ? 'text-blue-600 font-semibold' : 'text-black'}`}>
                  {option.name}
                </span>
                {isSelected && (
                  <span className="ml-auto text-blue-600 font-semibold">✓</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
