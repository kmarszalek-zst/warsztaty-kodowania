import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

export default function StudentDetails() {
  return (
    <div className="p-8 sm:p-10" >
      <h2 className="text-sm font-bold uppercase tracking-wide text-violet-700">
        O mnie
      </h2>
      <p className="mt-3 leading-7 text-slate-600">
        Nazywam się Alan Łącki i jestem uczniem klasy 1Tc. Interesuje się programowaniem. W wolnym czasie lubię grać w gry i oglądać filmy.
      </p>
      <a
        href="https://github.com/lackialantc-cmyk"
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white transition hover:bg-slate-700"
      >
        Mój profil GitHub <FiArrowUpRight aria-hidden="true" />


      </a>
      
      <Link 
        href="/nauczyciel"
        className=" border border-white outline 10px  mt-6 inline-flex items-center justify-center gap-3 rounded-xl bg-slate-900 px-6 py-3 font-bold text-white transition hover:bg-slate-700"
      >
        Mój nauczyciel informatyki<FiArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  );
}
