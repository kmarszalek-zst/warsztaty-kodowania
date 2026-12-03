import { FiUser } from "react-icons/fi";
import ProfileLayout from "../../components/general/ProfileLayout";
<<<<<<<< HEAD:src/app/Szymon Dziadosz/page.js
import StudentDetails from "../../components/1Tc-Szymon-Dziadosz/StudentDetails";
========
import StudentDetails from "../../components/1tc-antoni-tobiasz/StudentDetails";
>>>>>>>> origin/main:src/app/1tc-antoni-tobiasz/page.js

export const metadata = {
  title: "Wizytówka ucznia — Twoje imię i nazwisko — ZST Koduj",
  description:
    "Wizytówka ucznia Twoje imię i nazwisko z klasy Twoja klasa w warsztatach ZST Koduj.",
};

export default function StudentTemplatePage() {
  return (
    <ProfileLayout>
      <article className="mt-8 overflow-hidden rounded-3xl border border-violet-200 bg-white shadow-lg">
        <div className="bg-green-600 p-8 text-white sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div
              aria-label="Miejsce na zdjęcie ucznia"
              className="flex h-28 w-28 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-violet-200 bg-violet-600 text-violet-100"
            >
              <img src="https://avatars.githubusercontent.com/u/340120866?v=4" 
              alt="Antoni Tobiasz" 
              className="h-full w-full object-cover" />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
<<<<<<<< HEAD:src/app/Szymon Dziadosz/page.js
                Szymon Dziadosz
              </h1>
              <p className="mt-2 font-medium text-violet-100">
                Klasa: [1TC]
========
                Antoni Tobiasz
              </h1>
              <p className="mt-2 font-medium text-violet-100">
                Klasa: 1tc
>>>>>>>> origin/main:src/app/1tc-antoni-tobiasz/page.js
              </p>
            </div>
          </div>
        </div>
        <StudentDetails />
      </article>
    </ProfileLayout>
  );
}
