import { motion } from 'framer-motion';
import { Chrono } from 'react-chrono';
import { experiences } from '../content/experiences';
import { sectionIds } from '../content/sectionIds';
import { fadeUpVariants } from '../lib/src/utils/motionVariants';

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
                    className="text-4xl font-poppins font-bold text-dark-blue text-center mb-12"
                    variants={fadeUpVariants}
                >
                    My Experiences
                </motion.h2>
                <motion.div style={{ width: '100%', height: 'auto' }} variants={fadeUpVariants}>
                    <Chrono
                        items={experiences.map(({ logo, ...experience }) => ({
                            ...experience,
                            cardTitle: logo ? (
                                <span className="flex min-w-0 flex-col items-start gap-3">
                                    <img
                                        src={logo}
                                        alt="A&O Shearman logo"
                                        className="experience-company-logo"
                                    />
                                    <span>{experience.cardTitle}</span>
                                </span>
                            ) : experience.cardTitle,
                        }))}
                        mode="VERTICAL"
                        cardHeight={150}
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
                    />
                </motion.div>
            </div>
            <style>{chronoGlobalStyles}</style>
        </motion.section>
    );
};

export default ExperienceSection;
