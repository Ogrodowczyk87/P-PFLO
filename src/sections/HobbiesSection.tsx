import { hobbies } from '../content/hobbies';
import { sectionIds } from '../content/sectionIds';
import { TiltCard } from '../components/ui/TiltCard';

const HobbiesSection = () => {
  return (
    <section
      id={sectionIds.hobbies}
      className="py-16 flex items-center justify-center bg-slate-50"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-plex-mono font-bold text-dark-blue text-center mb-12">
          My Hobbies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 justify-items-center">
          {hobbies.map((hobby) => (
            <TiltCard
              key={hobby.id}
              className="h-full w-full max-w-sm min-w-0"
              surfaceClassName="bg-white border border-slate-200 shadow-sm rounded-xl p-6 text-center"
              maxTilt={3}
            >
              <div className="text-5xl mb-4">{hobby.icon}</div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">
                {hobby.title}
              </h3>
              <p className="text-slate-700">{hobby.description}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HobbiesSection;
