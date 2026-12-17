import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

export default function StudentDetails() {
  return (
    <div className="rounded-2xl bg-black p-8 sm:p-10">
  <h2 className="text-sm font-bold uppercase tracking-wide text-green-500">
    O mnie
  </h2>
      <p className="mt-3 leading-7 text-green-400">
    Sigma
  </p>
      <a
    href="https://github.com/kuzmenkaandriejtc-max"
      target="_blank"
      rel="noreferrer"
      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 font-bold text-black transition hover:bg-green-400"
    >
        Mój profil GitHub <FiArrowUpRight aria-hidden="true" />
      </a>
     ㅤ

       <Link
        href="/nauczyciel"
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-800 px-5 py-3 font-bold text-black transition hover:bg-green-400"
      >
        Mój nauczyciel informatyki <FiArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  );
}
