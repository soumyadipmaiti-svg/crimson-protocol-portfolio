import { useEffect, useRef, useState } from "react";
import QRCodeAssemble from "@/components/originkit/ui/qr-code-assemble";
import { CONTACT } from "../data/portfolio";

/**
 * Scannable WhatsApp QR built with the Originkit QR Code Assemble component.
 * High-contrast light plate + dark modules, no hover distortion, no loop
 * teardown, and a clear quiet zone so any phone camera can read it.
 */
export default function WhatsAppQR() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [qrSize, setQrSize] = useState(300);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      // 0.77 keeps a quiet zone of about 4.3 modules on every side once the QR settles.
      if (w > 0) setQrSize(Math.max(170, Math.round(w * 0.77)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      className="qr-stage"
      ref={wrapRef}
      role="img"
      aria-label={`WhatsApp QR code linking to ${CONTACT.whatsappLink}. Scan it to start a WhatsApp chat.`}
    >
      <QRCodeAssemble
        text={CONTACT.whatsappLink}
        variant="fan"
        background="#F1F0EC"
        color="#111315"
        size={qrSize}
        speed={60}
        spread={50}
        showButton={false}
        loop={false}
        tint={false}
        play={false}
        advanced={{
          hover: 0,
          pointerPush: 0,
          trailOpacity: 0,
          particleOpacity: 0,
          grain: 0,
          vignette: 0,
          seedOffset: 0,
          holdMs: 0,
        }}
        style={{ width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}
      />
      <span className="corner c1" aria-hidden="true"></span>
      <span className="corner c2" aria-hidden="true"></span>
      <span className="corner c3" aria-hidden="true"></span>
      <span className="corner c4" aria-hidden="true"></span>
    </div>
  );
}
