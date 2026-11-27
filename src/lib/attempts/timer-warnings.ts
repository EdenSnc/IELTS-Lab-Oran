export type TimeWarningThreshold = 5 | 10 | null;

/**
 * Computes whether the 10-minute or 5-minute IELTS CBT time warning dialog
 * should be displayed.
 *
 * Guard invariant: a threshold T (600s or 300s) only triggers if the section
 * started strictly above T (`initialSectionSeconds > T`). This prevents a
 * 10-minute (600s) familiarisation sample from firing "You have 10 minutes
 * remaining" on second 0.
 */
export function computeActiveTimeWarning(input: {
  timeLeftSeconds: number;
  initialSectionSeconds: number;
  dismissedWarning: TimeWarningThreshold;
}): TimeWarningThreshold {
  const { timeLeftSeconds, initialSectionSeconds, dismissedWarning } = input;
  if (timeLeftSeconds <= 0) return null;

  if (initialSectionSeconds > 300 && timeLeftSeconds <= 300) {
    return dismissedWarning === 5 ? null : 5;
  }

  if (initialSectionSeconds > 600 && timeLeftSeconds <= 600) {
    return dismissedWarning === 10 ? null : 10;
  }

  return null;
}
