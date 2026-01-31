"use client";

import { WorkItemResponse } from "../types";
import Link from "next/link";

export default function WorkItemCard({ item }: { item: WorkItemResponse }) {
  return (
    <Link href={`/work-items/${item.id}`}>
      <div className="bg-white shadow p-3 rounded mb-3 border hover:bg-gray-50 cursor-pointer">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-sm text-gray-600">{item.description}</p>
        <p className="text-xs mt-2 text-blue-600">{item.currentState}</p>
      </div>
    </Link>
  );
}
