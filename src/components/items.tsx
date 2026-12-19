"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SoundLink from "./sound-link";
import { useSound } from "./hooks/use-sound";

export type ItemLink = {
  label?: string;
  href: string;
};

export type Item = {
  id?: string;
  name: string;
  description: string;
  href?: string;
  links?: ItemLink[];
  onClick?: () => void;
  target?: "_blank" | "_self";
};

type ItemsProps = {
  items: Item[];
  className?: string;
  anchorRows?: boolean;
};

type ListItemProps = Omit<Item, "id">;

function ListItem({
  name,
  description,
  href,
  links,
  onClick,
  target = "_blank",
}: ListItemProps) {
  const { play } = useSound();

  const hasSingleLink = !!href && !links?.length;
  const isClickable = !hasSingleLink && !links?.length && !!onClick;

  const body = (
    <div className="project-list-row group flex w-full flex-col justify-between gap-2 rounded-(--r-s) px-3 py-2.5 sm:flex-row sm:gap-4">
      <h2 className="flex-1 font-mono text-base font-bold transition-colors group-hover:text-primary sm:text-lg">
        {name}
      </h2>
      <div className="flex-1">
        <p className="text-base">{description}</p>
        {!!links?.length && (
          <div>
            <div
              aria-hidden="true"
              className="mt-2 mb-2 border-t border-white/10"
            />
            <div className="flex flex-wrap gap-2">
              {links.map((link) => (
                <SoundLink
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs no-underline hover:text-primary"
                >
                  {link.label ?? link.href}
                </SoundLink>
              ))}
            </div>
          </div>
        )}
      </div>
      {hasSingleLink && (
        <ArrowUpRight
          className="hidden h-5 w-5 shrink-0 text-foreground/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary sm:block"
          aria-hidden="true"
        />
      )}
      {isClickable && (
        <ArrowUpRight
          className="hidden h-5 w-5 shrink-0 text-foreground/40 sm:block"
          aria-hidden="true"
        />
      )}
      {!hasSingleLink && !isClickable && (
        <ArrowUpRight
          className="hidden h-5 w-5 shrink-0 invisible text-foreground/40 sm:block"
          aria-hidden="true"
        />
      )}
    </div>
  );

  if (hasSingleLink) {
    return (
      <Link
        href={href}
        target={target === "_blank" ? "_blank" : undefined}
        rel={target === "_blank" ? "noreferrer" : undefined}
        className="block"
        onMouseEnter={() => play("hover")}
        onClick={() => play("open")}
      >
        {body}
      </Link>
    );
  }

  if (isClickable) {
    return (
      <button
        type="button"
        className="block w-full cursor-pointer text-left"
        onMouseEnter={() => play("hover")}
        onClick={() => {
          play("click");
          onClick();
        }}
      >
        {body}
      </button>
    );
  }

  return body;
}

export default function Items({ items, className, anchorRows }: ItemsProps) {
  return (
    <div className={`flex flex-col ${className ?? "gap-4"}`}>
      {items.map((item, index) => {
        const { id, ...itemProps } = item;

        return (
          <div
            key={id ?? item.href ?? `${item.name}-${index}`}
            id={anchorRows ? id : undefined}
            className="scroll-mt-6"
          >
            <ListItem {...itemProps} />
          </div>
        );
      })}
    </div>
  );
}
