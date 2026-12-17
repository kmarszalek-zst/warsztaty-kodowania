import { FiArrowUpRight, FiCode, FiMusic } from "react-icons/fi";
import Link from "next/link";

export default function StudentDetails() {
  return (
    <div className="p-8 sm:p-10">
      <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">
        O mnie
      </h2>
      <p className="mt-3 leading-7 text-slate-600">
        Nazywam się Tobiasz Ryznar i uczę się w technikum w klasie 1Tc. Interesuję się programowaniem oraz nowoczesnymi technologiami. W wolym czasie lubię grać w gry , słuchać muzyki i oglądać filmy .
      </p>
      <a
        href="https://github.com/ryznartobiasztc-dev"
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white transition hover:bg-slate-700"
      >
        Mój profil GitHub <FiArrowUpRight aria-hidden="true" />
      </a>
      <Link
        href="/nauczyciel"
        
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white transition hover:bg-slate-700"
      
      >
        Mój nauczyciel informatyki
      </Link>
    </div>
  );
}
