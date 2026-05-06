/**
 * Audit log stub — every authenticated action is logged here.
 *
 * In production, this maps to the HIPAA-required audit pipeline:
 * - Persistent storage with tamper-evident logging
 * - Minimum 6-year retention per HIPAA §164.530(j)
 * - Fields: userId, action, resourceId, timestamp, IP, userAgent
 */
export function auditLog(
  event: string,
  resourceId?: string,
  metadata?: Record<string, string>
): void {
  // TODO: Replace with production audit pipeline (e.g., POST /api/audit)
  console.log(
    `[AUDIT] ${new Date().toISOString()} | ${event}${resourceId ? ` | resource=${resourceId}` : ''}`,
    metadata ?? ''
  );
}
