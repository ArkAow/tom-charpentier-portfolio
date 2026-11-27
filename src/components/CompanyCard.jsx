import { useEffect, useRef, useState } from "react";

const styles = {
  biotonix: { logo: "h-20 w-28", hoverBg: "hover:bg-white", link: "text-blue-400" },
  limoges: { hoverBg: "hover:bg-[#b60017]" },
  webprocoder: { hoverImage: "res/wpc-bg.png", link: "text-[#c1cd25]" },
  lias: { hoverImage: "res/ensma_batiment.jpg" },
};

export default function CompanyCard({ company }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const style = styles[company.id] ?? {};
  const panelId = `${company.id}-panel`;

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className={`group relative flex w-full flex-col overflow-hidden rounded-lg border-2 border-primary bg-tertiary md:w-[calc(60%-0.625rem)]
        transition-colors duration-300 hover:border-[rgba(249,249,249,0.7)] ${open ? "" : style.hoverBg ?? ""}`}>
      {style.hoverImage && (
        <img
          src={style.hoverImage}
          alt=""
          className={`absolute inset-0 z-0 h-full w-full object-cover opacity-0 transition-opacity duration-500
            ${open ? "" : "group-hover:opacity-100"}`}/>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`relative z-10 flex min-h-24 w-full flex-1 items-center gap-4 px-5 text-left text-white 
          ${open ? "justify-start" : "justify-center"}`}>
        <img
          src={company.logo}
          alt=""
          className={`shrink-0 object-contain ${style.logo ?? "h-16 w-16"}`}/>
        <span className={`text-sm font-medium ${open ? "block" : "hidden"}`}>{company.name}</span>
      </button>

      <div
        id={panelId}
        className={`relative z-10 grid transition-[grid-template-rows] duration-300 
        ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="space-y-3 px-5 pb-5 text-sm text-white sm:text-justify">
            {company.description.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
            <a
              href={company.url}
              tabIndex={open ? 0 : -1}
              className={`inline-block underline ${style.link ?? ""}`}>
              {company.urlLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}