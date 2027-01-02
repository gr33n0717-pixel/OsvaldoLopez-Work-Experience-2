import EventRow from "./EventRow";
import EmptyState from "../../components/EmptyState";
import { useEffect, useMemo, useState } from "react";
import { TableSkeleton } from "../../components/Skeleton";

const SEARCH_DELAY_MS = 250;

export default function ActivityFeed({ events, compact, total, children, loading }) {
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setAppliedQuery(query), SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const needle = appliedQuery.trim().toLowerCase();

  const filtered = useMemo(() => {
    return events.filter((event) => {
      if (!needle) return true;

      return (
        event.message.toLowerCase().includes(needle) ||
        event.actor.toLowerCase().includes(needle) ||
        event.target.toLowerCase().includes(needle)
      );
    });
  }, [events, needle]);

  return (
    <>
      <div className="filters">
        <input
          type="search"
          className="input input--search"
          placeholder="Search by person, customer or message"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search activity"
        />
        {children}
      </div>



        {loading ? (
          <div className="card">

            <TableSkeleton rows={12} columns={3} />
          </div>
      ) : filtered.length > 0 ? (
        <div className="card">
        <div className={`feed ${compact ? "feed--compact" : ""}`}>
          <div className="feed__summary">
            Showing {filtered.length} of {total}
          </div>

          <ul className="feed__list">
            {filtered.map((event) => (
              <EventRow key={event.id} event={event} compact={compact} />
            ))}
          </ul>
        </div>
        </div>
      ) : (
        <EmptyState
          title="No matching events"
          body={`Nothing in the last ${total} events matches your filters.`}
        />
      )}
    </>
  );
}
