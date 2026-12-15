import { useEffect, useState } from "react";
import { loadEvents, loadedEvents } from "./events";

/**
 * The event store for a component: { status, events }. `status` is "loading",
 * "ready" or "error". Pass `events` on to getEvents().
 */
export function useEvents() {
  const [state, setState] = useState(() => {
    const events = loadedEvents();
    return events ? { status: "ready", events } : { status: "loading", events: [] };
  });

  useEffect(() => {
    if (state.status !== "loading") return;
    let active = true;
    loadEvents().then(
      (events) => active && setState({ status: "ready", events }),
      (error) => {
        console.error("Could not load events", error);
        if (active) setState({ status: "error", events: [] });
      }
    );
    return () => {
      active = false;
    };
  }, [state.status]);

  return state;
}
