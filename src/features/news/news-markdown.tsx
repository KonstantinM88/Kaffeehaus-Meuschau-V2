import Markdown from "react-markdown";

export function NewsMarkdown({ body }: { body?: string | null }) {
  return (
    <Markdown components={{ h1: "h2" }} skipHtml disallowedElements={["img"]}>
      {body ?? ""}
    </Markdown>
  );
}
