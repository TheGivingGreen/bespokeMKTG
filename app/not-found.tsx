import { HTTPAccessErrorFallback } from "next/dist/client/components/http-access-fallback/error-fallback";

// Same markup and styles as Next's built-in 404; only the message is Bespoke's.
export default function NotFound() {
  return (
    <HTTPAccessErrorFallback
      status={404}
      message="This page doesn't exist. The rest of the site does."
    />
  );
}
