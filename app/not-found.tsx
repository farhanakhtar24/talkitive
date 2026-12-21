import EmptyState from "./components/EmptyState";

const NotFound = () => (
  <main className="h-dvh">
    <EmptyState
      title="Page not found"
      text="The link may be old or mistyped."
      action={{ label: "Go to your chats", href: "/conversations" }}
    />
  </main>
);

export default NotFound;
