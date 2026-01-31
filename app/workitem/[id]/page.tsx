"use client";

import { useParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/api";
import { StateTransitionResponse, WorkItemResponse } from "../../types";

export default function WorkItemDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { data: item } = useQuery({
    queryKey: ["workItem", id],
    queryFn: async () =>
      (await api.get(`/work-items/${id}`)).data as WorkItemResponse,
  });

  const { data: timeline } = useQuery({
    queryKey: ["timeline", id],
    queryFn: async () =>
      (await api.get(`/work-items/${id}/timeline`))
        .data as StateTransitionResponse[],
  });

  const transitionMutation = useMutation({
    mutationFn: (newState: string) =>
      api.post(`/work-items/${id}/transition`, { newState }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workItem", id] });
      queryClient.invalidateQueries({ queryKey: ["timeline", id] });
      queryClient.invalidateQueries({ queryKey: ["workItems"] });
    },
  });

  if (!item) return <div className="p-6">Loading...</div>;

  const nextStates: Record<string, string[]> = {
    TODO: ["IN_PROGRESS"],
    IN_PROGRESS: ["REVIEW"],
    REVIEW: ["DONE"],
    DONE: [],
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">{item.title}</h1>
      <p className="mb-4 text-gray-700">{item.description}</p>
      <p className="mb-4 font-semibold">Current State: {item.currentState}</p>

      <div className="mb-6">
        <h2 className="font-bold mb-2">Move To:</h2>
        {nextStates[item.currentState].map((state) => (
          <button
            key={state}
            onClick={() => transitionMutation.mutate(state)}
            className="bg-green-600 text-white px-3 py-1 rounded mr-2"
          >
            {state}
          </button>
        ))}
      </div>

      <div>
        <h2 className="font-bold mb-2">Timeline</h2>
        <ul className="space-y-2">
          {timeline?.map((t, i) => (
            <li key={i} className="border p-2 rounded text-sm">
              {t.fromState ?? "START"} → {t.toState}
              <div className="text-gray-500 text-xs">
                {new Date(t.changedAt).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
