import { nextEvents } from "@/data/site-content";

export function NextEvents() {
  return (
    <section className="border-t border-border bg-surface px-6 py-12 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-3xl tracking-[0.08em] text-foreground sm:text-4xl">
          {nextEvents.title.toUpperCase()}
        </h2>
        {nextEvents.items.length === 0 ? (
          <p className="mt-4 text-sm text-muted">{nextEvents.emptyMessage}</p>
        ) : (
          <ul className="mt-6 divide-y divide-border border border-border">
            {nextEvents.items.map((event) => (
              <li
                key={`${event.date}-${event.title}`}
                className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                    {event.date}
                  </p>
                  <p className="mt-1 font-medium text-foreground">{event.title}</p>
                </div>
                {event.location && (
                  <p className="text-sm text-muted">{event.location}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
