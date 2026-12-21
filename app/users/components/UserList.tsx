"use client";
import React, { useState } from "react";
import SearchInput from "@/app/components/Inputs/SearchInput";
import { SafeUser } from "@/app/libs/safeUser";
import UserBox from "./UserBox";

type Props = {
  items: SafeUser[];
};

const UserList = ({ items }: Props) => {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const visible = items.filter(({ name, email }) =>
    `${name ?? ""} ${email ?? ""}`.toLowerCase().includes(search),
  );

  return (
    <aside className="list-panel">
      <div className="space-y-4 px-4 pb-3 pt-6">
        <h1 className="px-1 font-display text-2xl font-semibold tracking-tight">
          People
        </h1>
        <SearchInput label="Search people" value={query} onChange={setQuery} />
      </div>
      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {visible.map((item) => (
          <UserBox key={item.id} data={item} />
        ))}
        {!visible.length && (
          <p className="px-4 py-8 text-center text-sm text-muted">
            {search
              ? `No one matches "${query.trim()}"`
              : "No one else is here yet"}
          </p>
        )}
      </div>
    </aside>
  );
};

export default UserList;
