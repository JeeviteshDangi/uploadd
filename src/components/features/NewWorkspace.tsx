
// components/features/NewWorkspace.tsx
"use client";
import { Button } from "../ui";

interface NewWorkspaceProps {
  onClick: () => void;
}

export default function NewWorkspace({ onClick }: NewWorkspaceProps) {
  return (
    <Button
      onClick={onClick}
      variant="secondary"
      ariaLabel="New workspace"
    >
      New workspace
    </Button>
  );
}
