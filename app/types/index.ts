export interface CreateWorkItemRequest {
  title: string;
  description: string;
}

export interface WorkItemResponse {
  id: string;
  title: string;
  description: string;
  currentState: string;
  createdAt: string;
}

export interface StateTransitionResponse {
  fromState: string | null;
  toState: string;
  changedAt: string;
}
