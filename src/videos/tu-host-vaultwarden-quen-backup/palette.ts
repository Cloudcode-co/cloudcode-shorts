import { siGoogle, siVaultwarden, type SimpleIcon } from "simple-icons";
import { videoAsset } from "../../kit";

export const SLUG = "tu-host-vaultwarden-quen-backup";

// Files under public/videos/tu-host-vaultwarden-quen-backup/.
export const a = (path: string) => videoAsset(SLUG, path);

// A dark-mode messenger, tinted with Vaultwarden/Bitwarden blue and Google's
// own colours for the password-manager that bails the dev out at the end.
export const C = {
  night: "#070911", // ambient behind the phone
  bezel: "#000000",
  screen: "#141824", // messenger dark
  header: "#1B2130",
  field: "#232A3C",
  bubble: "#283043", // incoming bubble (Vaultwarden's messages)
  text: "#F4F6FB",
  sub: "#8B93A8",
  blue: "#175DDC", // Bitwarden blue -> the send button, the accent
  google: "#4285F4",
  googleGreen: "#34A853",
  white: "#FFFFFF",
  flash: "#FFFFFF",
  danger: "#FF5A5F",
};

export const ICON_VAULTWARDEN: SimpleIcon = siVaultwarden;
export const ICON_GOOGLE: SimpleIcon = siGoogle;
