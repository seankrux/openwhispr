/**
 * Utility functions for audio device detection and management.
 * Shared between renderer components and audio manager.
 */

/**
 * Determines if a microphone device is a built-in device based on its label.
 * Works across macOS, Windows, and Linux platforms.
 */
export function isBuiltInMicrophone(label: string): boolean {
  const lowerLabel = label.toLowerCase();

  // Remove "microphone" before matching phone and headphone labels.
  const labelWithoutMicrophone = lowerLabel.replace(/microphone/g, " ");
  const externalIndicators = [
    "bluetooth",
    "airpods",
    "wireless",
    "usb",
    "external",
    "headset",
    "webcam",
    "iphone",
    "ipad",
    "phone",
    "continuity",
  ];

  // Names such as "Galaxy Cell" use a standalone phone indicator.
  if (
    /\bcell(?:ular)?\b/.test(labelWithoutMicrophone) ||
    externalIndicators.some((indicator) => labelWithoutMicrophone.includes(indicator))
  ) {
    return false;
  }

  // Keep the broader "cell" check for generic microphone labels.
  return (
    lowerLabel.includes("built-in") ||
    lowerLabel.includes("internal") ||
    lowerLabel.includes("macbook") ||
    lowerLabel.includes("integrated") ||
    (lowerLabel.includes("microphone") && !labelWithoutMicrophone.includes("cell"))
  );
}
