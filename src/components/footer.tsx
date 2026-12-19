import { SoundToggleButton, ThemeToggleButton } from "./appearance-controls";

export default function Footer({ className = "container pb-10" }: { className?: string }) {
  return (
    <footer className={className} role="contentinfo" aria-label="Site footer">
      <div className="flex items-center justify-end gap-3 border-t border-(--line) pt-4">
        <ThemeToggleButton />
        <SoundToggleButton />
      </div>
    </footer>
  );
}
