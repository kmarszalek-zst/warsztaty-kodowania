import { FiUser } from "react-icons/fi";
import ProfileLayout from "../../components/general/ProfileLayout";
import StudentDetails from "../../components/1Tc-Szymon-Dziadosz/StudentDetails";
import Image from "next/image";

export const metadata = {
  title: "Wizytówka ucznia — Twoje imię i nazwisko — ZST Koduj",
  description:
    "Wizytówka ucznia Twoje imię i nazwisko z klasy Twoja klasa w warsztatach ZST Koduj.",
};

export default function StudentTemplatePage() {
  return (
    <ProfileLayout>
      <article className="mt-8 overflow-hidden rounded-3xl border border-violet-200 bg-white shadow-lg">
        <div className="bg-violet-700 p-8 text-white sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Image
            src="https://avatars.githubusercontent.com/u/340124435?s=400&u=1d5e08fd2292db0e404aba352d236e366f5547ee&v=4"
            alt="Zdjęcie profilowe Szymon Dziadosz"
            width={144}
            height={144}
            sizes="(max-width: 640px) 112px, 144px"
            className="h-28 w-28 rounded-2xl border-2 border-white object-cover shadow-sm outline outline-1 outline-slate-200 sm:h-36 sm:w-36"
            priority
          />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                Szymon Dziadosz
              </h1>
              <p className="mt-2 font-medium text-violet-100">
                Klasa: [1TC]
              </p>
            </div>
          </div>
        <StudentDetails />
      </article>
    </ProfileLayout>
  );
}
