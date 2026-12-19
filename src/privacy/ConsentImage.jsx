import { useConsent } from "./ConsentContext.jsx";

export default function ConsentImage({ src, srcSet, alt, fallbackSrc = "/images/acolhimento.svg", fallbackAlt = "Ilustração de uma paisagem verde tranquila", fetchPriority, ...props }) {
  const { preferences } = useConsent();
  const remote = new RegExp("^(?:https?:)?//", "i").test(src || "");
  const useRemote = !remote || preferences?.images === true;
  const imageSrc = useRemote ? src : fallbackSrc;
  if (!imageSrc) return null;
  return (
    <img
      {...props}
      fetchpriority={fetchPriority}
      src={imageSrc}
      srcSet={useRemote ? srcSet : undefined}
      alt={useRemote ? alt : fallbackAlt}
      referrerPolicy="no-referrer"
    />
  );
}
