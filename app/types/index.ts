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

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
}

