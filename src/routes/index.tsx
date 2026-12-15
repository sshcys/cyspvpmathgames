import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/components/duel/game";

export const Route = createFileRoute("/")({
  component: Game,
});
