import type { StatCardItem } from "@/types/landing";

/**
 * @file demo-data.ts
 * @description Centralized placeholder demo data and illustrative landing stats.
 * This ensures no realistic personal identifiable information (PII) or fake
 * trust signals are hardcoded inside individual UI components.
 *
 * NOTE: These values are placeholders pending full backend integration.
 */

/**
 * Demo profile placeholder data.
 */
export const DEMO_PROFILE = {
  firstName: "Demo",
  lastName: "User",
  displayName: "Demo User",
  email: "user@example.com",
  timezone: "Africa/Lagos",
  currency: "USD",
  legalEntity: "Demo Labs Inc.",
  billingCountry: "United States",
} as const;

/**
 * Demo security and recovery placeholder contacts.
 */
export const DEMO_SECURITY = {
  primaryEmail: "user@example.com",
  backupContact: "+1 555 0100", // Standard safe US placeholder phone number
  recoveryCodesStatus: "generated and stored offline",
} as const;

/**
 * Device platform for an active session row. Drives which icon is rendered —
 * it is presentational metadata only and never a session credential.
 */
export type SessionDeviceType = "desktop" | "mobile";

/**
 * A placeholder active-session row shown on the security tab.
 *
 * SECURITY: every field here is non-sensitive display metadata. No session
 * token, cookie, or bearer credential is ever stored or rendered — only the
 * device label, approximate location, and last-active hint a user needs to
 * recognise (and revoke) a session.
 */
export interface DemoSession {
  /** Stable identifier used as the React key and revoke target. */
  id: string;
  /** Human-readable device/browser label, e.g. "Chrome on Windows". */
  device: string;
  /** Approximate, coarse location label — never a precise address. */
  location: string;
  /** Last-active hint, e.g. "Current session" or "Last active 2 hours ago". */
  lastActive: string;
  /** Platform, used to pick the icon. */
  deviceType: SessionDeviceType;
  /** True for the session belonging to this browser; it cannot be revoked. */
  isCurrent: boolean;
}

/**
 * Demo active sessions. Centralised here (instead of hardcoded in the
 * component) so the security tab renders from a typed source and no fake
 * session metadata is baked into JSX.
 */
export const DEMO_SESSIONS: readonly DemoSession[] = [
  {
    id: "current-browser",
    device: "Chrome on Windows",
    location: "Lagos, Nigeria",
    lastActive: "Current session",
    deviceType: "desktop",
    isCurrent: true,
  },
  {
    id: "iphone-15-pro",
    device: "iPhone 15 Pro",
    location: "Mobile app",
    lastActive: "Last active 2 hours ago",
    deviceType: "mobile",
    isCurrent: false,
  },
] as const;

/**
 * Demo connected wallets with clearly redacted/placeholder addresses.
 */
export const DEMO_WALLETS = [
  {
    name: "Primary Treasury",
    network: "Stellar Mainnet",
    address: "GB-REDACTED-DEMO-STELLAR-ADDRESS-XXXX",
    status: "Default settlement wallet",
  },
  {
    name: "Operations Wallet",
    network: "Starknet",
    address: "0x-REDACTED-DEMO-STARKNET-ADDRESS-XXXX",
    status: "Approvals required for outbound transfers",
  },
] as const;

/**
 * Landing page marketing metrics, marked as illustrative placeholder statistics.
 */
export const ILLUSTRATIVE_STATS: StatCardItem[] = [
  { value: "$2.5B+", label: "Transaction Volume" },
  { value: "150K+", label: "Active Users" },
  { value: "99.9%", label: "Uptime" },
  { value: "<3s", label: "Transaction Speed" },
];
