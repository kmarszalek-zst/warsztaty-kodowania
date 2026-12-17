import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

export default function StudentDetails() {
  return (
    <div className="p-8 sm:p-10">
      <h2 className="text-sm font-bold uppercase tracking-wide text-violet-700">
        O mnie
      </h2>
      <p className="mt-3 leading-7 text-slate-600">
        Chodzę do ZST w Jaśle na profilu programista. Chcę zostać full-stack web developerem i tworzyć własne aplikacje internetowe.
      </p>
      <div className="mt-6 flex flex-row gap-4">
          <a
            href="https://github.com/brzezowskiwiktortc-star"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white transition hover:bg-slate-700"
          >
            Mój profil GitHub <FiArrowUpRight aria-hidden="true" />
          </a>
        
          <Link
            href="/nauczyciel"
            className="rounded-xl border px-5 py-3 font-bold bg-slate-900 text-white transition hover:bg-slate-700"
          >
            Mój nauczyciel informatyki
          </Link>
      </div>
    </div>
  );
}
