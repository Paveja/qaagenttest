import { Check, Circle, MoreHorizontal } from "lucide-react";

const columns = [
  {
    title: "To do",
    tone: "bg-muted text-muted-foreground",
    tasks: [
      {
        title: "Explore creative directions",
        tag: "Design",
        initials: "JL",
        date: "Jun 12",
        color: "bg-primary-soft text-primary",
      },
      {
        title: "Map the customer journey",
        tag: "Strategy",
        initials: "AM",
        date: "Jun 14",
        color: "bg-warning-soft text-warning",
      },
    ],
  },
  {
    title: "In progress",
    tone: "bg-primary-soft text-primary",
    tasks: [
      {
        title: "Build something great",
        tag: "Development",
        initials: "MK",
        date: "Jun 10",
        color: "bg-success-soft text-success",
      },
      {
        title: "Bring the brand to life",
        tag: "Design",
        initials: "JL",
        date: "Jun 11",
        color: "bg-primary-soft text-primary",
      },
    ],
  },
  {
    title: "Done",
    tone: "bg-success-soft text-success",
    tasks: [
      {
        title: "Kick things off",
        tag: "Planning",
        initials: "AM",
        date: "Jun 06",
        color: "bg-warning-soft text-warning",
      },
      {
        title: "Find our north star",
        tag: "Strategy",
        initials: "MK",
        date: "Jun 08",
        color: "bg-primary-soft text-primary",
      },
    ],
  },
];
export function WorkspaceBoard() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {columns.length === 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          No sample projects to display.
        </p>
      )}
      {columns.map((column) => (
        <div key={column.title} className="rounded-control bg-background p-3">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold">
            <span className={`flex size-5 items-center justify-center rounded-full ${column.tone}`}>
              {column.title === "Done" ? (
                <Check className="size-3" aria-hidden />
              ) : (
                <Circle className="size-2" aria-hidden />
              )}
            </span>
            {column.title}
          </p>
          <div className="space-y-3">
            {column.tasks.length === 0 && (
              <p className="text-sm text-muted-foreground">No tasks in this column yet.</p>
            )}
            {column.tasks.map((task) => (
              <div
                key={task.title}
                className="rounded-control border border-border bg-card p-3 shadow-card"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className={`rounded px-2 py-1 text-xs font-medium ${task.color}`}>
                    {task.tag}
                  </span>
                  <MoreHorizontal className="size-3 text-muted-foreground" aria-hidden />
                </div>
                <p className="min-h-11 text-sm font-medium">{task.title}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="flex size-6 items-center justify-center rounded-full bg-muted text-xs font-medium">
                    {task.initials}
                  </span>
                  <span>{task.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
