import { icons } from "@/lib/icons";

/** Inline line icon from the shared set; sized by font-size, coloured by currentColor. */
export function Icon({ name, className = "" }: { name: keyof typeof icons; className?: string }) {
  return <svg className={`ic ${className}`} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] }} />;
}
