import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import ChallengeInstructions from "../components/general/ChallengeInstructions";
import ChallengeThreePlaceholder from "../components/general/ChallengeThreePlaceholder";
import ChallengeTwoInstructions from "../components/general/ChallengeTwoInstructions";
import GitAccountSetup from "../components/general/GitAccountSetup";
import HomeHeader from "../components/general/HomeHeader";
import HomeIntro from "../components/general/HomeIntro";
import ProfileCard from "../components/general/ProfileCard";
import WorkshopSteps from "../components/general/WorkshopSteps";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-stone-50 text-slate-900">
      <HomeHeader />
      <HomeIntro />
      <WorkshopSteps />

      <section
        id="ekipa"
        className="mx-auto max-w-6xl px-6 pb-16 sm:px-10 sm:pb-20"
      >
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-lime-800">
            Nasza ekipa
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Poznaj ludzi za kodem.
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-slate-600">
            Zobacz wizytówki osób, które tworzą ten projekt.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ProfileCard
            href="/nauczyciel"
            name="Klaudiusz Marszałek"
            description="Nauczyciel"
            image="https://avatars.githubusercontent.com/u/57961329?v=4"
            variant="teacher"
          />

          {/* Uczniowie: skopiuj kartę i uzupełnij własne dane oraz adres strony. */}
          </div>
          
          {/* Dodaj kolejne karty uczniów powyżej. */}
        <h3 className="mt-10 text-xl font-black tracking-tight">Klasa 1 TC</h3>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Uczniowie 1 TC: skopiuj kartę i uzupełnij własne dane oraz adres strony. */}
          
          <ProfileCard
            href="/1tc-jacek-bogacz"
            name="Jacek Bogacz"
            description="Klasa: 1 TC"
            image="https://avatars.githubusercontent.com/u/344002923?v=4"
          />
          <ProfileCard
            href="/1tc-wiktor-brzezowski"
            name="Wiktor Brzeżowski"
            description="Klasa: 1 TC"
            image="https://avatars.githubusercontent.com/u/340120448?v=4"
          />
          <ProfileCard
            href="/1tc-antoni-byczek"
            name="Antoni Byczek"
            description="Klasa: 1Tc"
            image="https://avatars.githubusercontent.com/u/259967531?v=4"
            variant="uczeń"
          />
          <ProfileCard
            href="/1tc-szymon-dziadosz"
            name="Szymon Dziadosz"
            description="Klasa: 1Tc"
            image="https://avatars.githubusercontent.com/u/340124435?v=4"
            variant="uczeń"
          />
           <ProfileCard
            href="/1tc-maciej-jarosz"
            name="Maciej Jarosz"
            description="Klasa: 1 TC"
            image="https://avatars.githubusercontent.com/u/340122521?v=4"
          />
           <ProfileCard
            href="/1tc-alan-lacki"
            name="Alan Łącki"
            description="Klasa: 1 TC"
            image="https://avatars.githubusercontent.com/u/78901316?v=4"
          />
          <ProfileCard
            href="/1tc-andriej-kuzmenka"
            name="Andriej Kuzmenka"
            description="1TC"
            image="https://avatars.githubusercontent.com/u/343521935?s=400&u=01b0f174284a37e3d9fc966581f6646778d02c6b&v=4"
            variant="1TC"
          />
          <ProfileCard
            image="https://avatars.githubusercontent.com/u/340120171?v=4"
            href="1tc-jakub-marynowski"
            name="Jakub Marynowski"
            description="Klasa: 1 TC"
          />
          <ProfileCard
            href="/1tc-alex-mroczka"
            name="Alex Mroczka"
            description="Klasa: 1 TC"
            image="https://avatars.githubusercontent.com/u/340124808?v=4"
            variant="Student"
          />
          <ProfileCard
            href="/1tc-filip-pisz"
            name="Filip Pisz"
            description="Klasa: 1 TC"
            image="https://avatars.githubusercontent.com/u/340131343?s=400&u=0626f0cd5dac334c18bd72ed011972b8ce3cff9a&v=4"
            variant="Student"
          />
          <ProfileCard
            href="/1tc-tobiasz-ryznar"
            name="Tobiasz Ryznar"
            description="Klasa: 1 TC"
            image="https://avatars.githubusercontent.com/u/340120984?s=400&u=39c8ec70ddbf3576ab6  828ad842ae2c0f20db1c0&v=4"
          />
          <ProfileCard
            href="/1tc-antoni-tobiasz"
            name="Antoni Tobiasz"
            description="Klasa: 1 TC"
            image="https://avatars.githubusercontent.com/u/340120866?v=4&size=64"
          />
        </div>
        <h3 className="mt-10 text-xl font-black tracking-tight">Klasa 2 TE</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Uczniowie 2 TE: skopiuj kartę i uzupełnij własne dane oraz adres strony. */}
         
          <ProfileCard
            href="/2te-aleks-kirilov"
            name="Aleks Kirilov"
            description="Klasa: 2 TE"
              image="/images.jpg"
          />
          <ProfileCard
            href="/2te-kacper-stasiowski"
            name="Kacper Stasiowski"
            description="Klasa: 2 TE"
              image="https://avatars.githubusercontent.com/u/343085314?v=4"
          />
          
          <ProfileCard
            href="/2te-radek-wnek"
            name="Radek Wnęk"
            description="Klasa: 2 TE"
            image="https://avatars.githubusercontent.com/u/356226833?v=4&size=64"
          />
          <ProfileCard
            href="/2te-hubert-zajac"
            name="Hubert Zając"
            description="Klasa: 2 TE"
            image="https://avatars.githubusercontent.com/u/340163436?v=4"
          />
          {/* Dodaj kolejne karty uczniów powyżej. */}
        </div>
      </section>

      <ChallengeInstructions />
      <ChallengeTwoInstructions />
      <ChallengeThreePlaceholder />
      <GitAccountSetup />

      <footer className="pb-8 text-center text-sm text-slate-500">
        <p>Eksperymentuj, pytaj, poprawiaj. Tak powstaje dobry kod.</p>
      </footer>
    </main>
  );
}