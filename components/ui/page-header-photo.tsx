import Image from "next/image";

/** Site photograph behind a page header, with the same dark blue effect as the quote page. Place it first inside the header section. */
export default function PageHeaderPhoto({ src }: { src: string }) {
  return (
    <>
      <Image src={src} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071E33]/97 via-[#071E33]/82 to-[#071E33]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071E33]/70 via-transparent to-transparent" />
    </>
  );
}
