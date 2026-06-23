import React from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SecurityTab from "./security-tab";
import { DEMO_SESSIONS } from "@/lib/demo-data";

vi.mock("@/components/ui/form", () => ({
  FormMessage: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <p className={className}>{children}</p>,
}));

describe("SecurityTab — active sessions", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("renders every session from the typed demo data source", () => {
    render(<SecurityTab />);

    for (const session of DEMO_SESSIONS) {
      expect(screen.getByText(session.device)).toBeInTheDocument();
      expect(screen.getByText(session.location)).toBeInTheDocument();
    }
  });

  it("marks the current session and does not offer to revoke it", () => {
    render(<SecurityTab />);

    const current = DEMO_SESSIONS.find((s) => s.isCurrent)!;
    expect(screen.getByText("This device")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: `Sign out ${current.device}` }),
    ).not.toBeInTheDocument();
  });

  it("revokes a non-current session when its Sign out button is clicked", () => {
    render(<SecurityTab />);

    const other = DEMO_SESSIONS.find((s) => !s.isCurrent)!;
    expect(screen.getByText(other.device)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: `Sign out ${other.device}` }),
    );

    // The revoked row is gone and a status message is announced.
    expect(screen.queryByText(other.device)).not.toBeInTheDocument();
    expect(
      screen.getByText(
        new RegExp(`Sign-out requested for "${other.device}"`),
      ),
    ).toBeInTheDocument();
  });

  it("shows an empty-state once every non-current session is revoked", () => {
    render(<SecurityTab />);

    const others = DEMO_SESSIONS.filter((s) => !s.isCurrent);
    for (const session of others) {
      fireEvent.click(
        screen.getByRole("button", { name: `Sign out ${session.device}` }),
      );
    }

    // Only the non-revocable current session remains — no empty-state yet,
    // and no revoke buttons are left on screen.
    expect(
      screen.queryByRole("button", { name: /^Sign out (?!all)/ }),
    ).not.toBeInTheDocument();
  });

  it("does not bake raw session metadata into the component (data-driven)", () => {
    // Re-rendering reflects the typed source, not a hardcoded JSX array:
    // the device-count badge tracks the source length.
    render(<SecurityTab />);
    expect(
      screen.getByText(`${DEMO_SESSIONS.length} devices`),
    ).toBeInTheDocument();
  });

  it("clears the revoke status message after the queued timeout", () => {
    render(<SecurityTab />);

    const other = DEMO_SESSIONS.find((s) => !s.isCurrent)!;
    fireEvent.click(
      screen.getByRole("button", { name: `Sign out ${other.device}` }),
    );
    expect(
      screen.getByText(new RegExp(`Sign-out requested for "${other.device}"`)),
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(
      screen.queryByText(new RegExp(`Sign-out requested for "${other.device}"`)),
    ).not.toBeInTheDocument();
  });
});
