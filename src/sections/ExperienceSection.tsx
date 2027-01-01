import { motion } from 'framer-motion';
import { Chrono } from 'react-chrono';
import { experiences } from '../content/experiences';
import { sectionIds } from '../content/sectionIds';
import { fadeUpVariants } from '../lib/src/utils/motionVariants';
import { TiltCard } from '../components/ui/TiltCard';

const chronoGlobalStyles = `
.chrono-controls,
.chrono-icons,
.chrono-container .timeline-main-wrapper .timeline-controls,
.timeline-controls-wrapper {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
}

.chrono-container {
    overflow: visible !important;
    height: auto !important;
}

.timeline-main-wrapper {
    overflow: visible !important;
    height: auto !important;
}

.timeline-vertical-container {
    overflow: visible !important;
    height: auto !important;
}

/* Let each custom card own its background and transform within the timeline. */
.portfolio-theme .experience-card-shell {
    height: auto;
    padding: 0;
    overflow: visible;
    background: transparent;
    box-shadow: none;
}

.portfolio-theme .experience-card-shell > header {
    display: none;
}

.portfolio-theme .experience-card-content {
    width: 100%;
    height: auto;
    max-height: none;
    overflow: visible;
}
`;

const ExperienceSection = () => {
    return (
        <motion.section
            id={sectionIds.experience}
            className="bg-cod py-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUpVariants}
        >
            <div className="container mx-auto px-4">
                <motion.h2
                    className="text-4xl font-plex-mono font-bold text-dark-blue text-center mb-12"
                    variants={fadeUpVariants}
                >
                    My Experiences
                </motion.h2>
                <motion.div style={{ width: '100%', height: 'auto' }} variants={fadeUpVariants}>
                    <Chrono
                        items={experiences.map(({ title }) => ({ title }))}
                        classNames={{
                            card: 'experience-card-shell',
                            cardText: 'experience-card-content',
                        }}
                        mode="VERTICAL"
                        cardHeight={150}
                        fontSizes={{ title: '1rem' }}
                        hideControls={true}
                        disableNavOnKey
                        disableToolbar
                        scrollable={false}
                        useReadMore={false}
                        showAllCardsHorizontal={false}
                        enableOutline={false}
                        theme={{
                            primary: 'var(--timeline-primary)',
                            secondary: 'var(--timeline-secondary)',
                            cardBgColor: 'var(--surface)',
                            cardTitleColor: 'var(--timeline-card-title)',
                            cardSubtitleColor: 'var(--timeline-subtitle)',
                            cardDetailsColor: 'var(--muted)',
                            textColor: 'var(--timeline-subtitle)',
                            titleColor: 'var(--timeline-title)',
                            titleColorActive: 'var(--timeline-active-text)',
                        }}
                    >
                        {experiences.map((experience) => (
                            <TiltCard
                                key={`${experience.title}-${experience.cardTitle}`}
                                className="w-full min-w-0"
                                surfaceClassName="min-h-[150px] bg-white border border-slate-200 shadow-sm rounded-xl p-6 [overflow-wrap:anywhere]"
                                maxTilt={3}
                            >
                                <p className="experience-card-date mb-3 text-sm font-semibold text-accent-yellow min-[1025px]:hidden">
                                    {experience.title}
                                </p>
                                {experience.logo && (
                                    <img
                                        src={experience.logo}
                                        alt={`${experience.cardTitle} logo`}
                                        className="experience-company-logo mb-3"
                                    />
                                )}
                                <h3 className="text-xl font-semibold text-dark-blue mb-2">
                                    {experience.cardTitle}
                                </h3>
                                <p className="font-medium text-slate-700 mb-3">
                                    {experience.cardSubtitle}
                                </p>
                                <p className="text-slate-600 leading-relaxed">
                                    {experience.cardDetailedText}
                                </p>
                            </TiltCard>
                        ))}
                    </Chrono>
                </motion.div>
            </div>
            <style>{chronoGlobalStyles}</style>
        </motion.section>
    );
};

export default ExperienceSection;
