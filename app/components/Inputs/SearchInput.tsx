"use client";
import React from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

const SearchInput = ({ label, value, onChange }: Props) => (
  <div className="relative">
    <HiMagnifyingGlass
      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
      aria-hidden="true"
    />
    <input
      type="search"
      aria-label={label}
      placeholder={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="field !bg-raised !py-2 !pl-9 [&:not(:focus)]:!border-transparent"
    />
  </div>
);

export default SearchInput;
