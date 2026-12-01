"use client";

import { ChevronDown, Search } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";

type Option = { value: string; label: string };

/** Custom list so the menu stays on the field. Native selects open in the wrong place in a scaled preview. */
export function FieldSelect({
  id,
  name,
  options,
  placeholder,
  invalid,
  describedBy,
  required,
  searchable,
  searchPlaceholder = "Search",
  searchEmpty = "No matches",
  onChange,
}: {
  id: string;
  name: string;
  options: readonly Option[];
  placeholder: string;
  invalid?: boolean;
  describedBy?: string;
  required?: boolean;
  /** Pins a filter field to the top of the menu. Used by the country list. */
  searchable?: boolean;
  searchPlaceholder?: string;
  searchEmpty?: string;
  onChange?: (value: string) => void;
}) {
  const items: Option[] = [{ value: "", label: placeholder }, ...options];
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [box, setBox] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement | null>(null);
  const setMenuRef = (node: HTMLElement | null) => {
    menuRef.current = node;
  };
  const searchRef = useRef<HTMLInputElement>(null);
  const focusedOpen = useRef(false);
  const needle = query.trim().toLowerCase();
  const visible = searchable && needle
    ? options.filter((item) => item.label.toLowerCase().includes(needle))
    : items;
  const activeIndex = visible.length ? Math.min(active, visible.length - 1) : 0;
  const typed = useRef("");
  const typedAt = useRef(0);
  const selected = options.find((option) => option.value === value);
  const listId = `${id}-list`;

  function place() {
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const gap = 4;
    const spaceBelow = window.innerHeight - rect.bottom - gap - 8;
    const spaceAbove = rect.top - gap - 8;
    const below = spaceBelow >= 160 || spaceBelow >= spaceAbove;
    const maxHeight = Math.max(120, Math.min(280, below ? spaceBelow : spaceAbove));
    const next = {
      top: below ? rect.bottom + gap : Math.max(8, rect.top - gap - maxHeight),
      left: rect.left,
      width: rect.width,
      maxHeight,
    };
    setBox((current) =>
      current &&
      current.top === next.top &&
      current.left === next.left &&
      current.width === next.width &&
      current.maxHeight === next.maxHeight
        ? current
        : next,
    );
  }

  useEffect(() => {
    if (!open) return;
    let frame = 0;
    const tick = () => {
      place();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [open, active, query]);

  useEffect(() => {
    if (!open) {
      focusedOpen.current = false;
      return;
    }
    if (!searchable || !box || focusedOpen.current) return;
    focusedOpen.current = true;
    searchRef.current?.focus();
  }, [open, searchable, box]);

  function choose(next: string) {
    setValue(next);
    onChange?.(next);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function openMenu(seed = "") {
    const next = seed.trim().toLowerCase();
    const list = searchable && next
      ? options.filter((item) => item.label.toLowerCase().includes(next))
      : items;
    setQuery(seed);
    setActive(seed ? 0 : Math.max(0, list.findIndex((item) => item.value === value)));
    setOpen(true);
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(visible.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(Math.max(0, visible.length - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = visible[activeIndex];
      if (item) choose(item.value);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        openMenu();
        return;
      }
      setActive((index) => Math.min(visible.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return;
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActive(visible.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) {
        openMenu();
        return;
      }
      const item = visible[activeIndex];
      if (item) choose(item.value);
    } else if (event.key === "Escape" || event.key === "Tab") {
      setOpen(false);
    } else if (searchable && event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      openMenu(event.key);
    } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const now = Date.now();
      typed.current = now - typedAt.current > 600 ? event.key : typed.current + event.key;
      typedAt.current = now;
      const query = typed.current.toLowerCase();
      const index = visible.findIndex((item) => item.label.toLowerCase().startsWith(query));
      if (index >= 0) {
        setActive(index);
        setOpen(true);
      }
    }
  }

  const optionsList = visible.length ? (
    visible.map((item, index) => (
      <li key={item.value || "empty"} role="presentation">
        <button
          type="button"
          role="option"
          id={`${id}-opt-${index}`}
          data-active={index === activeIndex ? "true" : undefined}
          aria-selected={item.value === value}
          className={index === activeIndex ? "is-active" : undefined}
          onMouseEnter={() => setActive(index)}
          onClick={() => choose(item.value)}
        >
          {item.label}
        </button>
      </li>
    ))
  ) : (
    <li className="v2-sched__menu-empty" role="presentation">
      {searchEmpty}
    </li>
  );

  const menu =
    open && box
      ? createPortal(
          searchable ? (
            <div
              ref={setMenuRef}
              className="v2-sched__menu v2-sched__menu--search"
              style={{ top: box.top, left: box.left, width: box.width, maxHeight: box.maxHeight }}
            >
              <div className="v2-sched__menu-search">
                <Search size={14} strokeWidth={2} aria-hidden="true" />
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  placeholder={searchPlaceholder}
                  autoComplete="off"
                  aria-label={searchPlaceholder}
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={visible.length ? `${id}-opt-${activeIndex}` : undefined}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onSearchKeyDown}
                />
              </div>
              <ul id={listId} className="v2-sched__menu-list" role="listbox">
                {optionsList}
              </ul>
            </div>
          ) : (
            <ul
              ref={setMenuRef}
              id={listId}
              className="v2-sched__menu"
              role="listbox"
              style={{ top: box.top, left: box.left, width: box.width, maxHeight: box.maxHeight }}
            >
              {optionsList}
            </ul>
          ),
          buttonRef.current?.closest(".v2") ?? document.body,
        )
      : null;

  return (
    <div className="v2-sched__select">
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        id={id}
        type="button"
        className={`v2-sched__select-btn${selected ? "" : " is-empty"}`}
        role="combobox"
        aria-controls={listId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-required={required || undefined}
        onClick={() => {
          if (open) setOpen(false);
          else openMenu();
        }}
        onKeyDown={onKeyDown}
      >
        <span>{selected?.label ?? placeholder}</span>
        <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
      </button>
      {menu}
    </div>
  );
}
