import type { EndpointRequest } from "./types";

// Keep the UI range in sync with validate_settings in the Rust engine.
export const MAX_BAUD_RATE = 12_000_000;

export function isValidBaudRate(baudRate: number): boolean {
  return Number.isInteger(baudRate) && baudRate >= 1 && baudRate <= MAX_BAUD_RATE;
}

export function hasValidBaudRate(endpoint: EndpointRequest): boolean {
  return endpoint.kind !== "serial" || isValidBaudRate(endpoint.settings.baudRate);
}
