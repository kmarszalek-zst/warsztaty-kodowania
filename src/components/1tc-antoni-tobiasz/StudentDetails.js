import { FiArrowUpRight } from "react-icons/fi";

export default function StudentDetails() {
  return (
    <div className="p-8 sm:p-10">
      <h2 className="text-sm font-bold uppercase tracking-wide text-violet-700">
        O mnie
      </h2>
      <p className="mt-3 leading-7 text-slate-600">
<<<<<<<< HEAD:src/components/1Tc-Szymon-Dziadosz/StudentDetails.js
        Tak aczkolwiek nie
      </p>
      <a
        href="https://github.com/JacekBogacz"
========
        Jestem uczniem klasy 1tc i lubię programować.
      </p>
      <a
        href="https://github.com/tobiaszantonitc-bit"
>>>>>>>> origin/main:src/components/1tc-antoni-tobiasz/StudentDetails.js
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white transition hover:bg-slate-700"
      >
        Mój profil GitHub <FiArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}