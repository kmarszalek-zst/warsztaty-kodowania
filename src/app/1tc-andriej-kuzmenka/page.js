import { FiUser } from "react-icons/fi";
import ProfileLayout from "../../components/general/ProfileLayout";
import StudentDetails from "../../components/1tc-andriej-kuzmenka/StudentDetails";
import Image from "next/image";

export const metadata = {
  title: "Wizytówka ucznia — Twoje imię i nazwisko — ZST Koduj",
  description:
    "Wizytówka ucznia Twoje imię i nazwisko z klasy Twoja klasa w warsztatach ZST Koduj.",
};

export default function StudentTemplatePage() {
  return (
    <ProfileLayout>
      <article className="mt-8 overflow-hidden rounded-3xl border border-blue-1000 bg-white shadow-lg">
        <div className="bg-gradient-to-r from-neutral-950 via-emerald-900 to-lime-400 p-8 text-white sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
           <Image
                         src="https://avatars.githubusercontent.com/u/343521935?s=400&u=6e0f5f1f525f8de69898eb8659ff4fc62fda60ee&v=4"
                         alt="Zdjęcie profilowe An"
                         width={128}
                         height={128}
                         className="h-28 w-28 rounded-3xl border-4 border-white/20 object-cover sm:h-32 sm:w-32"
                         priority
                       />
            <div>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                Andriej Kuzmenka 
              </h1>
              <p className="mt-2 font-medium text-violet-100">
                Klasa: 1tc
              </p>
            </div>
          </div>
        </div>
        <StudentDetails />
      </article>
    </ProfileLayout>
  );
}
