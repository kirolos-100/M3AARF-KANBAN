import { NextRequest, NextResponse } from "next/server";

export interface TaskData {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  column: string;
}

// ── In-memory store (persists within a single serverless invocation) ──
const initialTasks: TaskData[] = [
  {
    id: "1",
    title: "Setup project structure",
    description: "Initialize Next.js project and organize folders",
    priority: "high",
    column: "todo",
  },
  {
    id: "2",
    title: "Design Kanban layout",
    description: "Create 4-column layout (Backlog, In Progress, Review, Done)",
    priority: "high",
    column: "in-progress",
  },
  {
    id: "3",
    title: "Implement drag & drop",
    description: "Enable moving tasks between columns",
    priority: "high",
    column: "in-progress",
  },
  {
    id: "4",
    title: "Build task card component",
    description: "Display title, description, and priority",
    priority: "medium",
    column: "review",
  },
  {
    id: "5",
    title: "Create task dialog",
    description: "Form for adding and editing tasks",
    priority: "medium",
    column: "review",
  },
  {
    id: "6",
    title: "Integrate json-server API",
    description: "Fetch and persist tasks from mock backend",
    priority: "high",
    column: "todo",
  },
  {
    id: "7",
    title: "Add search functionality",
    description: "Filter tasks by title and description",
    priority: "medium",
    column: "todo",
  },
  {
    id: "8",
    title: "Implement pagination",
    description: "Load tasks with infinite scroll per column",
    priority: "medium",
    column: "in-progress",
  },
  {
    id: "9",
    title: "Optimize performance",
    description: "Use React Query caching and memoization",
    priority: "low",
    column: "done",
  },
  {
    id: "10",
    title: "Polish UI/UX",
    description: "Improve responsiveness and visual design",
    priority: "low",
    column: "done",
  },
];

// Global variable so the array survives across requests in the same process
declare global {
  var __kanbanTasks: TaskData[] | undefined;
}

function getTasks(): TaskData[] {
  if (!globalThis.__kanbanTasks) {
    globalThis.__kanbanTasks = [...initialTasks];
  }
  return globalThis.__kanbanTasks;
}

// ── GET /api/tasks ──────────────────────────────────────────────────────
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const page = Number(searchParams.get("_page") || "1");
  const limit = Number(searchParams.get("_limit") || "20");
  const query = searchParams.get("q")?.toLowerCase();

  let tasks = getTasks();

  // Full-text search across title & description
  if (query) {
    tasks = tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
    );
  }

  const total = tasks.length;
  const start = (page - 1) * limit;
  const paged = tasks.slice(start, start + limit);

  return NextResponse.json(paged, {
    headers: { "x-total-count": String(total) },
  });
}

// ── POST /api/tasks ─────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  const body = await request.json();
  const tasks = getTasks();

  const newTask: TaskData = {
    id: Math.random().toString(36).substring(2, 9),
    title: body.title,
    description: body.description ?? "",
    priority: body.priority ?? "medium",
    column: body.column ?? "todo",
  };

  tasks.push(newTask);
  return NextResponse.json(newTask, { status: 201 });
}
