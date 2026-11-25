import { cn } from "@/lib/utils";

/**
 * Labeled stand-in for a photo that hasn't been supplied yet.
 * Fills its parent; see IMAGES_NEEDED.md for the list of missing photos.
 */
const ImagePlaceholder = ({ label, className }) => (
  <div
    role="img"
    aria-label={`${label} (placeholder)`}
    className={cn(
      "flex size-full items-center justify-center border-2 border-dashed border-ink/25 p-4 text-center",
      className
    )}
  >
    <span className="font-sans text-small font-semibold leading-5 tracking-[0.06em] text-ink/70">
      {label}
      <br />
      <span className="font-normal tracking-normal">Photo coming soon</span>
    </span>
  </div>
);

export default ImagePlaceholder;
